export type User = { id: number; name: string; cognome?: string;};

const BASE = 'http://localhost:3000/api';

export async function getUsers(): Promise<User[]> {
  const res = await fetch(`${BASE}/users`);
  if (!res.ok) throw new Error('Failed to load users');
  return res.json();
}

export async function addUser(payload: { name: string; cognome: string; email?: string }) {
  const res = await fetch(`${BASE}/add-users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(Array.isArray(data.errors) ? data.errors.join(', ') : (data.error || 'Errore aggiunta utente'));
  return data as User;
}

export async function removeUser(id: number) {
  const res = await fetch(`${BASE}/remove-users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Errore rimozione utente');
  return data as { removed: User };
}
