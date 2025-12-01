export default function NumberPad({ mobile = false }) {
	const numbers = Array.from({ length: 9 }, (_, i) => i + 1);
	return (
		<div
			className={
				mobile
					? "md:hidden grid grid-cols-3 gap-3 w-full max-w-sm mx-auto mt-6"
					: "hidden md:grid grid-cols-3 gap-3 v-screen w-full py-[5.5%] m-8"
			}
		>
			{numbers.map((num) => (
				<button
					key={num}
					className="py-3 text-lg font-semibold border rounded-lg hover:bg-gray-100"
				>
					{num}
				</button>
			))}
		</div>
	);
}
