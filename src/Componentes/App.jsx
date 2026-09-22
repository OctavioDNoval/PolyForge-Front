import { Sidebar } from "./Sidebar/Sidebar";
import { ERDCanvas } from "./Canvas/ERDCanvas";
import { Toolbar } from "./Toolbar/Toolbar";

export const App = () => {
	return (
		<div className="w-screen h-screen flex flex-col bg-gray-900 overflow-hidden">
			<Toolbar />
			<div className="flex-1 flex overflow-hidden">
				<Sidebar />
				<ERDCanvas />
			</div>
		</div>
	);
};
