import { InteractionContextType, MessageFlags, SlashCommandBuilder } from 'discord.js';
import type { GuildSettings } from '../../store/settings.ts';
import { readPlace, type Command } from './types.ts';

export type Status = {
  uptimeSeconds: number;
  kokoroUp: boolean;
  // undefined = not in a voice channel. connected false = still joining.
  voice: { channelId: string; connected: boolean; waiting: number } | undefined;
  guild: GuildSettings;
  optedIn: boolean;
};

// 3725 → "1h 2m". Seconds only matter in the first minute.
export function formatUptime(seconds: number): string {
  const total = Math.floor(seconds);
  if (total < 60) return `${total}s`;
  const days = Math.floor(total / 86_400);
  const hours = Math.floor((total % 86_400) / 3_600);
  const minutes = Math.floor((total % 3_600) / 60);
  if (days > 0) return `${days}d ${hours}h ${minutes}m`;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

export function describeStatus(s: Status): string {
  const voice = s.voice === undefined ? 'not in a channel (use /join)' : `${s.voice.connected ? 'in' : 'joining'} <#${s.voice.channelId}>`;
  return [
    `Up for: **${formatUptime(s.uptimeSeconds)}**`,
    `Kokoro (voice engine): **${s.kokoroUp ? 'answering' : 'not answering'}**`,
    `Voice: **${voice}**`,
    `Reading: ${readPlace(s.guild.readChannelId)}`,
    `Messages waiting: **${s.voice?.waiting ?? 0}**`,
    `Queue mode: **${s.guild.queueMode}**`,
    `Name prefix: **${s.guild.namePrefix}**`,
    `Reading my messages here: **${s.optedIn ? 'on' : 'off'}**`,
  ].join('\n');
}

export const status: Command = {
  data: new SlashCommandBuilder().setName('status').setDescription("Check that I'm working, and why I might not be reading.").setContexts(InteractionContextType.Guild).toJSON(),

  async execute(interaction, ctx) {
    // The Kokoro check can take 2 s; Discord wants an answer within 3.
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });
    const kokoroUp = await ctx.kokoro.health();
    const session = ctx.sessions.get(interaction.guildId);
    await interaction.editReply(
      describeStatus({
        uptimeSeconds: process.uptime(),
        kokoroUp,
        voice: session && { channelId: session.channelId, connected: session.status === 'ready', waiting: session.queue.waitingCount },
        guild: ctx.settings.getGuild(interaction.guildId),
        optedIn: ctx.settings.getMember(interaction.guildId, interaction.user.id).optedIn,
      }),
    );
  },
};
