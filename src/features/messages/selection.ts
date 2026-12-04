import { messages } from '../../content/messages';
import type { Message, Mood } from '../../types/message';

export function pickMessage(mood?: Mood, previousId?: string): Message {
  const eligible = mood ? messages.filter((item) => item.moods.includes(mood)) : messages;
  const alternatives = eligible.filter((item) => item.id !== previousId);
  const pool = alternatives.length ? alternatives : eligible;
  return pool[Math.floor(Math.random() * pool.length)];
}
