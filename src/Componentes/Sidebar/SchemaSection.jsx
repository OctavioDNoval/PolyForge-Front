import { useState } from "react";
import { useSchemaStore } from "../store/schemaStore";
import { SchemaForm } from "./SchemaForm";

export const SchemaSection = () => {
	const schemas = useSchemaStore((s) => s.schemas);
	const selectedSchema = useSchemaStore((s) => s.selectedSchema);
	const selectSchema = useSchemaStore((s) => s.selectSchema);
	const addSchema = useSchemaStore((s) => s.addSchema);
	const removeSchema = useSchemaStore((s) => s.removeSchema);

	const [showForm, setShowForm] = useState(false);

	const handleSave = (name) => {
		addSchema(name);
		setShowForm(false);
	};

	return (
		<div>
			<div className="flex items-center justify-between mb-1">
				<span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
					Schemas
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
					<SchemaForm
						onSave={handleSave}
						onCancel={() => setShowForm(false)}
					/>
				</div>
			)}

			<div className="flex flex-col gap-0.5">
				{schemas.map((s) => (
					<div
						key={s.name}
						className={`group flex items-center justify-between px-2 py-1 rounded cursor-pointer text-sm ${
							selectedSchema === s.name
								? "bg-indigo-700/40 text-white"
								: "text-gray-300 hover:bg-gray-700/50"
						}`}
						onClick={() => selectSchema(s.name)}
					>
						<span>{s.name}</span>
						<button
							onClick={(e) => {
								e.stopPropagation();
								removeSchema(s.name);
							}}
							className="opacity-0 group-hover:opacity-100 text-xs text-red-400 hover:text-red-300"
							title="Eliminar schema"
						>
							✕
						</button>
					</div>
				))}
			</div>
		</div>
	);
};
