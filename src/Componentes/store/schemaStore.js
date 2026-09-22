import { create } from "zustand";

const initialSchemas = [
	{
		name: "Sample",
		tables: [
			{
				name: "Usuario",
				primaryKey: "id_usuario",
				columns: [
					{ name: "id_usuario", type: "number", foreignKeys: [] },
					{ name: "nombre", type: "text", foreignKeys: [] },
					{ name: "email", type: "text", foreignKeys: [] },
				],
			},

		],
	},
];

const useSchemaStore = create((set, get) => ({
	schemas: initialSchemas,
	selectedSchema: "Sample",
	selectedTable: null,
	selectedColumn: null,
	canvasTheme: "light",

	setSchemas: (schemas) => set({ schemas }),

	selectSchema: (name) =>
		set({ selectedSchema: name, selectedTable: null, selectedColumn: null }),
	selectTable: (name) => set({ selectedTable: name, selectedColumn: null }),
	selectColumn: (name) => set({ selectedColumn: name }),

	addSchema: (name) =>
		set((state) => ({
			schemas: [...state.schemas, { name, tables: [] }],
			selectedSchema: name,
		})),

	removeSchema: (name) =>
		set((state) => ({
			schemas: state.schemas.filter((s) => s.name !== name),
			selectedSchema:
				state.selectedSchema === name
					? state.schemas.find((s) => s.name !== name)?.name ?? null
					: state.selectedSchema,
		})),

	addTable: (schemaName, table) =>
		set((state) => ({
			schemas: state.schemas.map((s) =>
				s.name === schemaName
					? { ...s, tables: [...s.tables, table] }
					: s,
			),
			selectedTable: table.name,
		})),

	removeTable: (schemaName, tableName) =>
		set((state) => ({
			schemas: state.schemas.map((s) =>
				s.name === schemaName
					? {
						...s,
						tables: s.tables
							.filter((t) => t.name !== tableName)
							.map((t) => ({
								...t,
								columns: t.columns.map((c) => ({
									...c,
									foreignKeys: c.foreignKeys.filter(
										(fk) =>
											!(
												fk.foreignSchemaName ===
												schemaName &&
												fk.foreignTableName ===
												tableName
											),
									),
								})),
							})),
					}
					: s,
			),
			selectedTable:
				state.selectedTable === tableName ? null : state.selectedTable,
		})),

	addColumn: (schemaName, tableName, column) =>
		set((state) => ({
			schemas: state.schemas.map((s) =>
				s.name === schemaName
					? {
						...s,
						tables: s.tables.map((t) =>
							t.name === tableName
								? { ...t, columns: [...t.columns, column] }
								: t,
						),
					}
					: s,
			),
		})),

	removeColumn: (schemaName, tableName, columnName) =>
		set((state) => ({
			schemas: state.schemas.map((s) =>
				s.name === schemaName
					? {
						...s,
						tables: s.tables.map((t) =>
							t.name === tableName
								? {
									...t,
									columns: t.columns
										.filter(
											(c) => c.name !== columnName,
										)
										.map((c) => ({
											...c,
											foreignKeys:
												c.foreignKeys.filter(
													(fk) =>
														!(
															fk.foreignSchemaName ===
															schemaName &&
															fk.foreignTableName ===
															tableName &&
															fk.foreignColumnName ===
															columnName
														),
												),
										})),
									primaryKey:
										t.primaryKey === columnName
											? ""
											: Array.isArray(
												t.primaryKey,
											)
												? t.primaryKey.filter(
													(pk) =>
														pk !==
														columnName,
												)
												: t.primaryKey,
								}
								: t,
						),
					}
					: s,
			),
		})),

	updateColumn: (schemaName, tableName, columnName, updates) =>
		set((state) => ({
			schemas: state.schemas.map((s) =>
				s.name === schemaName
					? {
						...s,
						tables: s.tables.map((t) =>
							t.name === tableName
								? {
									...t,
									columns: t.columns.map((c) =>
										c.name === columnName
											? { ...c, ...updates }
											: c,
									),
								}
								: t,
						),
					}
					: s,
			),
		})),

	setPrimaryKey: (schemaName, tableName, primaryKey) =>
		set((state) => ({
			schemas: state.schemas.map((s) =>
				s.name === schemaName
					? {
						...s,
						tables: s.tables.map((t) =>
							t.name === tableName
								? { ...t, primaryKey }
								: t,
						),
					}
					: s,
			),
		})),

	toggleCanvasTheme: () =>
		set((state) => ({
			canvasTheme: state.canvasTheme === "light" ? "dark" : "light",
		})),

	getCurrentSchema: () => {
		const state = get();
		return state.schemas.find((s) => s.name === state.selectedSchema);
	},

	getCurrentTable: () => {
		const state = get();
		const schema = state.schemas.find(
			(s) => s.name === state.selectedSchema,
		);
		return schema?.tables.find((t) => t.name === state.selectedTable) ?? null;
	},
}));

export { useSchemaStore };
