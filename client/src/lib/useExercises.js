import { api } from './api.js';

export async function toggleFavourite(exercise) {
  await api(`/exercises/${exercise.id}/favourite`, { method: exercise.favourite ? 'DELETE' : 'POST' });
}
