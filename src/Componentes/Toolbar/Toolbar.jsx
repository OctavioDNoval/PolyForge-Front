import { useState } from "react";
import { useSchemaStore } from "../store/schemaStore";
import { exportSchema } from "../services/api";

export const Toolbar = () => {
	const schemas = useSchemaStore((s) => s.schemas);
	const canvasTheme = useSchemaStore((s) => s.canvasTheme);
	const toggleCanvasTheme = useSchemaStore((s) => s.toggleCanvasTheme);
	const [status, setStatus] = useState(null);

	const handleExport = async () => {
		setStatus("loading");
		try {
			const result = await exportSchema(schemas);
			console.log("Schema exportado:", result);
			setStatus("success");
			setTimeout(() => setStatus(null), 2000);
		} catch (err) {
			console.error("Error al exportar schema:", err);
			setStatus("error");
			setTimeout(() => setStatus(null), 4000);
		}
	};

	return (
		<header className="h-10 flex items-center justify-between px-4 bg-gray-900 border-b border-gray-700 shrink-0">
			<div className="flex items-center gap-3">
				<span className="text-xs text-gray-500">
					{schemas.reduce((acc, s) => acc + s.tables.length, 0)} tablas
				</span>
			</div>

			<div className="flex items-center gap-2">
				<button
					onClick={toggleCanvasTheme}
					className="px-2 py-1 text-sm rounded hover:bg-gray-700 transition-colors"
					title={canvasTheme === "light" ? "Modo oscuro" : "Modo claro"}
				>
					{canvasTheme === "light" ? "☀" : "☾"}
				</button>

				{status === "success" && (
					<span className="text-xs text-green-400">
						Schema exportado ✓
					</span>
				)}
				{status === "error" && (
					<span className="text-xs text-red-400">
						Error al exportar
					</span>
				)}
				<button
					onClick={handleExport}
					disabled={status === "loading"}
					className="px-3 py-1 text-xs font-medium text-white bg-indigo-600 rounded hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{status === "loading" ? "Exportando..." : "Exportar Schema"}
				</button>
			</div>
		</header>
	);
};
