import { useState } from "react";

const DATA_TYPES = [
	"number",
	"text",
	"boolean",
	"datetime",
	"binary",
	"hierarchical",
	"geometric",
	"money",
	"other",
];

export const TableForm = ({ onSave, onCancel }) => {
	const [name, setName] = useState("");
	const [columns, setColumns] = useState([
		{ name: "id", type: "number" },
	]);

	const addColumn = () => {
		setColumns((prev) => [...prev, { name: "", type: "text" }]);
	};

	const removeColumn = (index) => {
		setColumns((prev) => prev.filter((_, i) => i !== index));
	};

	const updateColumn = (index, field, value) => {
		setColumns((prev) =>
			prev.map((c, i) => (i === index ? { ...c, [field]: value } : c)),
		);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!name.trim()) return;

		const validColumns = columns.filter((c) => c.name.trim());
		if (validColumns.length === 0) return;

		onSave({
			name: name.trim(),
			primaryKey: validColumns[0].name,
			columns: validColumns.map((c) => ({
				name: c.name.trim(),
				type: c.type,
				foreignKeys: [],
			})),
		});
	};

	return (
		<form onSubmit={handleSubmit} className="flex flex-col gap-2">
			<input
				autoFocus
				type="text"
				value={name}
				onChange={(e) => setName(e.target.value)}
				placeholder="Nombre de la tabla"
				className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500"
			/>

			<div className="text-xs font-medium text-gray-400 mt-1">
				Columnas
			</div>

			{columns.map((col, i) => (
				<div key={i} className="flex gap-1 items-center">
					<input
						type="text"
						value={col.name}
						onChange={(e) => updateColumn(i, "name", e.target.value)}
						placeholder="columna"
						className="flex-1 px-2 py-1 text-xs border border-gray-600 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500"
					/>
					<select
						value={col.type}
						onChange={(e) => updateColumn(i, "type", e.target.value)}
						className="px-1 py-1 text-xs border border-gray-600 rounded bg-gray-700 text-white focus:outline-none focus:border-indigo-500"
					>
						{DATA_TYPES.map((t) => (
							<option key={t} value={t}>
								{t}
							</option>
						))}
					</select>
					<button
						type="button"
						onClick={() => removeColumn(i)}
						className="p-1 text-xs text-red-400 hover:text-red-300"
						title="Eliminar columna"
					>
						✕
					</button>
				</div>
			))}

			<button
				type="button"
				onClick={addColumn}
				className="self-start px-2 py-0.5 text-xs text-indigo-400 border border-dashed border-indigo-500 rounded hover:bg-indigo-900/30"
			>
				+ Columna
			</button>

			<div className="flex gap-2 mt-1">
				<button
					type="submit"
					className="px-3 py-1 text-xs font-medium text-white bg-indigo-600 rounded hover:bg-indigo-500"
				>
					Guardar
				</button>
				<button
					type="button"
					onClick={onCancel}
					className="px-3 py-1 text-xs font-medium text-gray-300 bg-gray-600 rounded hover:bg-gray-500"
				>
					Cancelar
				</button>
			</div>
		</form>
	);
};
