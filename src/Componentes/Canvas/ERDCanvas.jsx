import { RelationshipDiagram } from "react-erd";
import { useSchemaStore } from "../store/schemaStore";

export const ERDCanvas = () => {
	const schemas = useSchemaStore((s) => s.schemas);
	const setSchemas = useSchemaStore((s) => s.setSchemas);
	const canvasTheme = useSchemaStore((s) => s.canvasTheme);

	const handleSchemasChange = (newSchemas) => {
		setSchemas(newSchemas);
	};

		return (
		<div className={`flex-1 h-full overflow-hidden canvas-${canvasTheme}`}>
			<RelationshipDiagram
				schemas={schemas}
				onSchemasChange={handleSchemasChange}
				tableColors={["#4F46E5", "#0891B2", "#059669", "#D97706", "#DC2626", "#7C3AED", "#DB2777", "#65A30D"]}
			/>
		</div>
	);
};
