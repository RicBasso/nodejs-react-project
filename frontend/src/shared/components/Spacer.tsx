type SpacerProps = {
	x?: number | string; // spazio orizzontale
	y?: number | string; // spazio verticale
};

function toCssSize(value?: number | string) {
	if (value === undefined) return undefined;
	return typeof value === 'number' ? `${value}px` : value;
}

export function Spacer({ x, y }: SpacerProps) {
	const width = toCssSize(x);
	const height = toCssSize(y);

	return (
		<div
			style={{
				width,
				height,
				display: 'block',
				flexShrink: 0,
			}}
		/>
	);
}

export default Spacer;
