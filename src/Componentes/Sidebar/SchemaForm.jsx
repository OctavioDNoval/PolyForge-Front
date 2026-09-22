import { useState } from "react";

export const SchemaForm = ({ onSave, onCancel }) => {
	const [name, setName] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!name.trim()) return;
		onSave(name.trim());
	};

	return (
		<form onSubmit={handleSubmit} className="flex flex-col gap-2">
			<input
				autoFocus
				type="text"
				value={name}
				onChange={(e) => setName(e.target.value)}
				placeholder="Nombre del schema"
				className="w-full px-2 py-1 text-sm border border-gray-600 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-indigo-500"
			/>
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
