type SourceLinksProps = {
	sourceIds?: string[];
	onSelect: (sourceId: string) => void;
};

export function SourceLinks({ sourceIds, onSelect }: SourceLinksProps) {
	if (!sourceIds) {
		return null;
	}

	if (sourceIds.length === 0) {
		return <span className="source-unavailable">Источник не найден</span>;
	}

	return (
		<div className="source-links" aria-label="Источники">
			{sourceIds.map((sourceId) => {
				const sourceNumber = Number.parseInt(sourceId.slice(1), 10);
				const label = Number.isNaN(sourceNumber)
					? `Источник ${sourceId}`
					: `Источник №${sourceNumber}`;

				return (
					<button
						className="source-link"
						key={sourceId}
						type="button"
						onClick={() => onSelect(sourceId)}
						title={`Показать ${label.toLowerCase()} в расшифровке`}
					>
						{label}
					</button>
				);
			})}
		</div>
	);
}
