import type { FormEvent } from 'react';
import { useState } from 'react';

type UserFormValues = {
	name: string;
	cognome: string;
};

type UserFormProps = {
	onSubmit?: (values: UserFormValues) => void | Promise<void>;
};

export function UserForm({ onSubmit }: UserFormProps) {
	const [values, setValues] = useState<UserFormValues>({ name: '', cognome: '' });

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!onSubmit) return;
		await onSubmit(values);
		setValues({ name: '', cognome: '' });
	}

	return (
		<form onSubmit={handleSubmit}>
			<div style={{ display: 'flex', flexDirection: 'row', gap: '0.75rem', maxWidth: 400}}>
				<label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
					<span>Nome</span>
					<input
						type="text"
						required
						value={values.name}
						onChange={(event) => setValues({ ...values, name: event.target.value })}
					/>
				</label>

				<label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
					<span>Cognome</span>
					<input
						type="text"
						required
						value={values.cognome}
						onChange={(event) => setValues({ ...values, cognome: event.target.value })}
					/>
				</label>

				<button type="submit">Salva</button>
			</div>
		</form>
	);
}

export default UserForm;

