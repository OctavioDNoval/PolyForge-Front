import { SchemaSection } from "./SchemaSection";
import { TableSection } from "./TableSection";
import { ColumnSection } from "./ColumnSection";

export const Sidebar = () => {
	return (
		<aside className="w-72 h-full flex flex-col bg-gray-800 border-r border-gray-700 overflow-y-auto">
			<div className="p-3 border-b border-gray-700">
				<h1 className="text-lg font-bold text-white">PolyForge</h1>
				<p className="text-[10px] text-gray-500">
					Editor de esquemas de base de datos
				</p>
			</div>

			<div className="flex-1 flex flex-col gap-4 p-3">
				<SchemaSection />
				<div className="border-t border-gray-700" />
				<TableSection />
				<div className="border-t border-gray-700" />
				<ColumnSection />
			</div>
		</aside>
	);
};
