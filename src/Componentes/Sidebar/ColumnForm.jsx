import { useState } from "react";
import { useSchemaStore } from "../store/schemaStore";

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

export const ColumnForm = ({ schemaName, tableName, onSave, onCancel }) => {
	const schemas = useSchemaStore((s) => s.schemas);

	const [name, setName] = useState("");
	const [type, setType] = useState("text");
	const [isFK, setIsFK] = useState(false);
	const [fkSchema, setFkSchema] = useState("");
	const [fkTable, setFkTable] = useState("");
	const [fkColumn, setFkColumn] = useState("");

	const otherSchemas = schemas.filter((s) => s.name !== schemaName);

	const selectedFkSchema = schemas.find((s) => s.name === fkSchema);
	const selectedFkTable = selectedFkSchema?.tables.find(
		(t) => t.name === fkTable,
	);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!name.trim()) return;

		const column = {
			name: name.trim(),
			type,
			foreignKeys: [],
		};

		if (isFK && fkSchema && fkTable && fkColumn) {
			column.foreignKeys.push({
				foreignSchemaName: fkSchema,
				foreignTableName: fkTable,
				foreignColumnName: fkColumn,
				constrained: true,
			});
		}

		onSave(column);
	};

	return (
		<form onSubmit={handleSubmit} className="flex flex-col gap-2">
			<input
				autoFocus
				type="text"
				value={name}
				onChange={(e) => setName(e.target.value)}
				placeholder="Nombre de la columna"
				className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500"
			/>

			<select
				value={type}
				onChange={(e) => setType(e.target.value)}
				className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-700 text-white focus:outline-none focus:border-indigo-500"
			>
				{DATA_TYPES.map((t) => (
					<option key={t} value={t}>
						{t}
					</option>
				))}
			</select>

			<label className="flex items-center gap-2 text-xs text-gray-300">
				<input
					type="checkbox"
					checked={isFK}
					onChange={(e) => setIsFK(e.target.checked)}
					className="accent-indigo-500"
				/>
				Es Foreign Key
			</label>

			{isFK && (
				<div className="flex flex-col gap-1.5 pl-2 border-l border-gray-600">
					<select
						value={fkSchema}
						onChange={(e) => {
							setFkSchema(e.target.value);
							setFkTable("");
							setFkColumn("");
						}}
						className="w-full px-2 py-1 text-xs border border-gray-600 rounded bg-gray-700 text-white focus:outline-none focus:border-indigo-500"
					>
						<option value="">Schema destino</option>
						{otherSchemas.map((s) => (
							<option key={s.name} value={s.name}>
								{s.name}
							</option>
						))}
						{schemas.find((s) => s.name === schemaName) && (
							<option value={schemaName}>{schemaName}</option>
						)}
					</select>

					<select
						value={fkTable}
						onChange={(e) => {
							setFkTable(e.target.value);
							setFkColumn("");
						}}
						disabled={!fkSchema}
						className="w-full px-2 py-1 text-xs border border-gray-600 rounded bg-gray-700 text-white focus:outline-none focus:border-indigo-500 disabled:opacity-50"
					>
						<option value="">Tabla destino</option>
						{schemas
							.find((s) => s.name === fkSchema)
							?.tables.filter((t) => t.name !== tableName)
							.map((t) => (
								<option key={t.name} value={t.name}>
									{t.name}
								</option>
							))}
					</select>

					<select
						value={fkColumn}
						onChange={(e) => setFkColumn(e.target.value)}
						disabled={!fkTable}
						className="w-full px-2 py-1 text-xs border border-gray-600 rounded bg-gray-700 text-white focus:outline-none focus:border-indigo-500 disabled:opacity-50"
					>
						<option value="">Columna destino</option>
						{selectedFkTable?.columns.map((c) => (
							<option key={c.name} value={c.name}>
								{c.name}
							</option>
						))}
					</select>
				</div>
			)}

			<div className="flex gap-2">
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
