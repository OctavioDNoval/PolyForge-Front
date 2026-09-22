const API_BASE_URL = import.meta.env.VITE_API_URL ?? "";

async function exportSchema(schemas) {
	const response = await fetch(`${API_BASE_URL}/api/schema`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(schemas),
	});

	if (!response.ok) {
		throw new Error(`Error ${response.status}: ${response.statusText}`);
	}

	return response.json();
}

export { exportSchema };
