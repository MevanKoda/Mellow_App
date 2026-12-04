export type Mood = 'stressed' | 'sad' | 'tired' | 'motivated';
export type Message = { id: string; text: string; author?: string; moods: Mood[] };
