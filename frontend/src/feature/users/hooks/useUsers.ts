import { useEffect, useState } from 'react';
import type { User } from '../api/api';
import { getUsers } from '../api/api';

export function useUsers() {
	const [users, setUsers] = useState<User[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function loadUsers() {
		setLoading(true);
		setError(null);
		try {
			const data = await getUsers();
			setUsers(data);
		} catch (e: unknown) {
			setError(e instanceof Error ? e.message : 'Errore nel caricamento utenti');
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		void loadUsers();
	}, []);

	return { users, loading, error, reload: loadUsers };
}
