# PolyForge

Frontend visual para diseñar esquemas de bases de datos mediante un diagrama entidad-relación (ERD) interactivo. Construido con React, react-erd (ReactFlow) y Zustand.

## Stack

| Tecnología | Uso |
|---|---|
| **React 19** | UI framework |
| **Vite 8** | Build tool / dev server |
| **Tailwind CSS v4** | Estilos utilitarios |
| **react-erd** | Canvas ERD (envuelve ReactFlow v11) |
| **Zustand** | Estado global |
| **Oxlint** | Linter |

## Estructura del proyecto

```
src/Componentes/
├── App.jsx                     # Layout principal: Toolbar + Sidebar + Canvas
├── store/
│   └── schemaStore.js          # Estado global (schemas, selección, CRUD)
├── services/
│   └── api.js                  # Llamadas al backend (exportar schema)
├── Sidebar/
│   ├── Sidebar.jsx             # Panel lateral contenedor
│   ├── SchemaSection.jsx       # Lista de schemas + agregar/eliminar
│   ├── SchemaForm.jsx          # Formulario para crear schema
│   ├── TableSection.jsx        # Lista de tablas del schema activo
│   ├── TableForm.jsx           # Formulario para crear tabla con columnas
│   ├── ColumnSection.jsx       # Columnas de la tabla activa
│   └── ColumnForm.jsx          # Formulario para crear columna (con FK opcional)
├── Canvas/
│   └── ERDCanvas.jsx           # Wrapper de react-erd conectado al store
└── Toolbar/
    └── Toolbar.jsx             # Barra superior con botón Exportar
```

## Componentes

### App.jsx
Punto de entrada. Renderiza el layout de 3 columnas: Toolbar arriba, Sidebar a la izquierda y Canvas al centro.

### Sidebar

| Componente | Función |
|---|---|
| **Sidebar** | Contenedor del panel lateral (304px) con scroll |
| **SchemaSection** | Muestra todos los schemas disponibles. Click para seleccionar, ✕ para eliminar, "+ Agregar" para crear uno nuevo |
| **SchemaForm** | Input inline para nombre del schema |
| **TableSection** | Muestra las tablas del schema seleccionado. Al crear una tabla se define su nombre y columnas iniciales |
| **TableForm** | Formulario inline con nombre de tabla y lista dinámica de columnas (nombre + tipo). La primera columna se establece como PK automáticamente |
| **ColumnSection** | Muestra las columnas de la tabla activa con indicadores PK (amarillo) y FK (cian). Botón ★ para cambiar PK, ✕ para eliminar |
| **ColumnForm** | Formulario inline: nombre, tipo (select), y opción de Foreign Key con selects encadenados schema → tabla → columna |

### Canvas (ERDCanvas.jsx)
Wrapper alrededor del componente `<RelationshipDiagram>` de react-erd. Lee `schemas` del store y sincroniza cambios via `onSchemasChange` → `setSchemas()`.

### Toolbar
Barra superior que muestra estadísticas (cantidad de tablas) y un botón "Exportar Schema" que envía el schema actual al backend via `POST /api/schema`.

## Store (Zustand)

`schemaStore.js` contiene:

| Estado | Tipo |
|---|---|
| `schemas` | `DatabaseSchemaInfo[]` — todos los schemas con sus tablas y columnas |
| `selectedSchema` | `string \| null` |
| `selectedTable` | `string \| null` |
| `selectedColumn` | `string \| null` |

| Acción | Descripción |
|---|---|
| `setSchemas(schemas)` | Reemplaza todo (usado por el canvas) |
| `addSchema(name)` | Crea schema vacío y lo selecciona |
| `removeSchema(name)` | Elimina schema con todas sus tablas |
| `addTable(schemaName, table)` | Agrega tabla al schema |
| `removeTable(schemaName, tableName)` | Elimina tabla y limpia FKs rotas |
| `addColumn(schemaName, tableName, column)` | Agrega columna a la tabla |
| `removeColumn(schemaName, tableName, columnName)` | Elimina columna, limpia FKs y PK si corresponde |
| `updateColumn(schemaName, tableName, columnName, updates)` | Actualiza propiedades de columna |
| `setPrimaryKey(schemaName, tableName, primaryKey)` | Cambia la PK de la tabla |
| `getCurrentSchema()` | Retorna el schema seleccionado |
| `getCurrentTable()` | Retorna la tabla seleccionada |

## Cómo funciona react-erd

[react-erd](https://github.com/CNimmo16/react-erd) es un componente React que renderiza diagramas entidad-relación usando ReactFlow. Recibe un array de `DatabaseSchemaInfo` y renderiza cada tabla como un nodo con:

- **Encabezado** con el nombre de la tabla (borde superior de color)
- **Filas de columnas** con icono (llave para PK, link para FK) + nombre + tipo
- **Handles de conexión** a izquierda (source) y derecha (target) de cada fila

### Interacciones del canvas

| Acción | Resultado |
|---|---|
| **Drag de handle izquierdo → handle derecho** | Crea una foreign key |
| **Drag de edge existente** | Reconecta (elimina y crea FK) |
| **Hover sobre tabla** | Resalta edges conectados |
| **onSchemasChange** | Callback con schemas actualizados después de conectar/desconectar |

### Tipos de datos del schema

```js
type DataType = "binary" | "number" | "boolean" | "text" | "datetime"
              | "hierarchical" | "geometric" | "money" | "other";
```

```js
// Estructura completa del schema
{
  name: "public",              // nombre del schema
  tables: [
    {
      name: "usuarios",
      primaryKey: "id",        // string o string[] para compuesta
      color: "#indigo",       // opcional, sobreescribe tableColors
      columns: [
        {
          name: "id",
          type: "number",
          foreignKeys: [
            {
              foreignSchemaName: "public",
              foreignTableName: "roles",
              foreignColumnName: "id",
              constrained: true   // FK con restricción (no se puede borrar del canvas)
            }
          ]
        }
      ]
    }
  ]
}
```

## Flujo de datos

```
Sidebar (CRUD) ──→ schemaStore ──→ ERDCanvas (react-erd)
                                            │
                                onSchemasChange
                                            │
                                            ↓
                                      schemaStore.setSchemas()
                                            │
                              Botón Exportar → api.js → POST /api/schema
```

## Backend API

El botón "Exportar Schema" envía un `POST` a `VITE_API_URL + "/api/schema"` con el body JSON completo de `schemas`. Configurar `VITE_API_URL` en `.env`:

```env
VITE_API_URL=http://localhost:3000
```

Si no está definida, se envía a `/api/schema` del mismo origen.

## Desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run lint     # oxlint
```
