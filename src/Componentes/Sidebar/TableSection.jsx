import { useState } from "react";
import { useSchemaStore } from "../store/schemaStore";
import { TableForm } from "./TableForm";

export const TableSection = () => {
	const schemas = useSchemaStore((s) => s.schemas);
	const selectedSchema = useSchemaStore((s) => s.selectedSchema);
	const selectedTable = useSchemaStore((s) => s.selectedTable);
	const selectTable = useSchemaStore((s) => s.selectTable);
	const addTable = useSchemaStore((s) => s.addTable);
	const removeTable = useSchemaStore((s) => s.removeTable);

	const [showForm, setShowForm] = useState(false);

	if (!selectedSchema) return null;

	const currentSchema = schemas.find((s) => s.name === selectedSchema);
	if (!currentSchema) return null;

	const handleSave = (table) => {
		addTable(selectedSchema, table);
		setShowForm(false);
	};

	return (
		<div>
			<div className="flex items-center justify-between mb-1">
				<span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
					Tablas ({selectedSchema})
				</span>
				<button
					onClick={() => setShowForm(true)}
					className="text-xs text-indigo-400 hover:text-indigo-300"
				>
					+ Agregar
				</button>
			</div>

			{showForm && (
				<div className="mb-2">
					<TableForm
						onSave={handleSave}
						onCancel={() => setShowForm(false)}
					/>
				</div>
			)}

			<div className="flex flex-col gap-0.5">
				{currentSchema.tables.map((t) => (
					<div
						key={t.name}
						className={`group flex items-center justify-between px-2 py-1 rounded cursor-pointer text-sm ${
							selectedTable === t.name
								? "bg-indigo-700/40 text-white"
								: "text-gray-300 hover:bg-gray-700/50"
						}`}
						onClick={() => selectTable(t.name)}
					>
						<span>{t.name}</span>
						<button
							onClick={(e) => {
								e.stopPropagation();
								removeTable(selectedSchema, t.name);
							}}
							className="opacity-0 group-hover:opacity-100 text-xs text-red-400 hover:text-red-300"
							title="Eliminar tabla"
						>
							✕
						</button>
					</div>
				))}
				{currentSchema.tables.length === 0 && (
					<p className="text-xs text-gray-500 italic px-2">
						Sin tablas
					</p>
				)}
			</div>
		</div>
	);
};
