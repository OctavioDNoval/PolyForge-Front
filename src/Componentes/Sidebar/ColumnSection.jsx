import { useState } from "react";
import { useSchemaStore } from "../store/schemaStore";
import { ColumnForm } from "./ColumnForm";

export const ColumnSection = () => {
	const schemas = useSchemaStore((s) => s.schemas);
	const selectedSchema = useSchemaStore((s) => s.selectedSchema);
	const selectedTable = useSchemaStore((s) => s.selectedTable);
	const addColumn = useSchemaStore((s) => s.addColumn);
	const removeColumn = useSchemaStore((s) => s.removeColumn);
	const setPrimaryKey = useSchemaStore((s) => s.setPrimaryKey);

	const [showForm, setShowForm] = useState(false);

	if (!selectedSchema || !selectedTable) return null;

	const currentSchema = schemas.find((s) => s.name === selectedSchema);
	const currentTable = currentSchema?.tables.find(
		(t) => t.name === selectedTable,
	);
	if (!currentTable) return null;

	const handleSave = (column) => {
		addColumn(selectedSchema, selectedTable, column);
		setShowForm(false);
	};

	const isPK = (colName) => {
		if (typeof currentTable.primaryKey === "string") {
			return currentTable.primaryKey === colName;
		}
		return currentTable.primaryKey?.includes(colName);
	};

	const isFK = (col) => col.foreignKeys.length > 0;

	return (
		<div>
			<div className="flex items-center justify-between mb-1">
				<span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
					Columnas ({selectedTable})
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
					<ColumnForm
						schemaName={selectedSchema}
						tableName={selectedTable}
						onSave={handleSave}
						onCancel={() => setShowForm(false)}
					/>
				</div>
			)}

			<div className="flex flex-col gap-0.5">
				{currentTable.columns.map((c) => (
					<div
						key={c.name}
						className="group flex items-center justify-between px-2 py-0.5 rounded text-xs text-gray-300"
					>
						<div className="flex items-center gap-1.5 overflow-hidden">
							{isPK(c.name) && (
								<span
									className="text-yellow-400 font-bold"
									title="Primary Key"
								>
									PK
								</span>
							)}
							{isFK(c) && (
								<span
									className="text-cyan-400 font-bold"
									title="Foreign Key"
								>
									FK
								</span>
							)}
							<span className="truncate">{c.name}</span>
							<span className="text-gray-500 shrink-0">
								{c.type}
							</span>
						</div>
						<div className="flex gap-1 shrink-0">
							{!isPK(c.name) && (
								<button
									onClick={() =>
										setPrimaryKey(
											selectedSchema,
											selectedTable,
											c.name,
										)
									}
									className="opacity-0 group-hover:opacity-100 text-[10px] text-yellow-500 hover:text-yellow-400"
									title="Establecer como PK"
								>
									★
								</button>
							)}
							<button
								onClick={() =>
									removeColumn(
										selectedSchema,
										selectedTable,
										c.name,
									)
								}
								className="opacity-0 group-hover:opacity-100 text-xs text-red-400 hover:text-red-300"
								title="Eliminar columna"
							>
								✕
							</button>
						</div>
					</div>
				))}
				{currentTable.columns.length === 0 && (
					<p className="text-xs text-gray-500 italic px-2">
						Sin columnas
					</p>
				)}
			</div>
		</div>
	);
};
