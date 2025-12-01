export default function ButtonsPanel() {
	return (
		<div className={"p-4 w-full flex gap-3 mt-6"}>
			<button className="flex-1 py-2 text-sm font-medium border rounded-lg hover:bg-gray-100">
				New Game
			</button>

			<button className="flex-1 py-2 text-sm font-medium border rounded-lg hover:bg-gray-100">
				Hint
			</button>

			<button className="flex-1 py-2 text-sm font-medium border rounded-lg hover:bg-gray-100">
				Check
			</button>
		</div>
	);
}
