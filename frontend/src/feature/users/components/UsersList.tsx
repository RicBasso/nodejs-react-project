import type { User } from '../api/api';

type UsersListProps = {
	users: User[];
	loading?: boolean;
	error?: string | null;
};

export function UsersList({ users, loading = false, error = null }: UsersListProps) {
	if (loading && users.length === 0) {
		return <p>Caricamento utenti...</p>;
	}

	if (error && users.length === 0) {
		return <p style={{ color: 'red' }}>{error}</p>;
	}

	return (
		<div>
			{error && (
				<p style={{ color: 'red', marginBottom: '0.75rem' }}>
					{error}
				</p>
			)}

			<ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
				{users.map((user) => (
					<li
						key={user.id}
						style={{
							padding: '0.5rem 0.75rem',
							borderRadius: '0.5rem',
							border: '1px solid #e5e7eb',
							backgroundColor: '#f9fafb',
						}}
					>
						<span>
							{user.name} {user.cognome}
						</span>
					</li>
				))}
			</ul>

			{loading && users.length > 0 && (
				<p style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}>Aggiornamento lista...</p>
			)}
		</div>
	);
}

export default UsersList;

