import appLogo from "../assets/logo.svg";

export default function Header() {
	return (
		<header className="w-full flex items-center justify-between px-4 py-3 border-b">
			<div className="flex items-center">
				<img src={appLogo} alt="Logo" className="w-8 h-8" />
			</div>

			<h1 className="text-xl font-semibold absolute left-1/2 -translate-x-1/2">
				SUDOKU
			</h1>

			<button className="flex items-center justify-center w-9 h-9 rounded-full hover:bg-gray-100">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					className="w-6 h-6"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
					stroke-width="1.7"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.89 3.31.876 2.42 2.42a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.89 1.543-.876 3.31-2.42 2.42a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.89-3.31-.876-2.42-2.42a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.89-1.543.876-3.31 2.42-2.42.996.574 2.247.09 2.573-1.065z"
					/>
					<circle cx="12" cy="12" r="3" />
				</svg>
			</button>
		</header>
	);
}
