export default function SudokuGrid() {
	const cells = Array.from({ length: 81 });

	return (
		<div className="flex justify-center w-full">
			<div className="grid grid-cols-9 border-4 border-gray-800 w-full max-w-sm">
				{cells.map((_, i) => (
					<div
						key={i}
						className="aspect-square border border-gray-300 flex items-center justify-center"
					>
						{i}
					</div>
				))}
			</div>
		</div>
	);
}
