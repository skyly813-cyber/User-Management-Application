export const sendData = async (url, payload) => {
	try {
		const response = await fetch(url, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
				my_key: "my_super_secret_phrase"
			},
			body: JSON.stringify(payload)
		})
		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`)
		}
		const data = await response.json()
		return data
	} catch (error) {
		console.error("Failed to send data:", error)
		throw error
	}
}