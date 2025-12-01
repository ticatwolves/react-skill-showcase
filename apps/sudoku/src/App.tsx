// import ButtonsPanel from "./components/ButtonsPanel";
import ButtonsPanel from "./components/ButtonsPanel";
import Footer from "./components/Footer";
import Header from "./components/Header";
import NumberPad from "./components/NumberPad";
import SudokuGrid from "./components/SudokuGrid";

export default function SudokuApp() {
	return (
		<div className="min-h-screen flex flex-col">
			<Header />
			<ButtonsPanel />
			<main className="flex-0 flex flex-col md:flex-row items-start justify-center gap-6 px-4 py-6">
				<SudokuGrid />
				<NumberPad />
				<NumberPad mobile />
			</main>
			<Footer />
		</div>
	);
}
