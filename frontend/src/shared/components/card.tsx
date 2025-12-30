import type { ReactNode } from 'react';

type CardProps = {
	title?: string;
	children: ReactNode;
	className?: string;
};

export function Card({ title, children, className }: CardProps) {
	return (
		<section
			className={className}
			style={{
				borderRadius: '0.75rem',
				border: '1px solid #e5e7eb',
				padding: '1.25rem',
				backgroundColor: '#ffffff',
				boxShadow: '0 1px 3px rgba(15,23,42,0.08)',
			}}
		>
			{title && (
				<h2
					style={{
                        color: '#111827',
						margin: 0,
						marginBottom: '0.75rem',
						fontSize: '1.1rem',
						fontWeight: 600,
					}}
				>
					{title}
				</h2>
			)}

			<div>{children}</div>
		</section>
	);
}

export default Card;

