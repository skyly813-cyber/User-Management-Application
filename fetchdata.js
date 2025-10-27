export const fetchData = async (url) => {
	try {
		const response = await fetch(url, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
				my_key: "my_super_secret_phrase",
			},
		})
		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`)
		}
		const data = await response.json()
		return data
	} catch (error) {
		console.log(error)
		throw error
	}
}
export const formFactory = () => {
	const form = document.createElement("form")

	const emailLabel = document.createElement("label")
	emailLabel.htmlFor = "userName"
	emailLabel.classList.add("form-label")
	emailLabel.textContent = "User's Name"
	
	const nameInput = document.createElement("input")
	nameInput.type = "text"
	nameInput.id = "userName"
	nameInput.classList.add("form-control")
	nameInput.ariaDescribedby = "namelHelp"
	
	form.appendChild(emailLabel)
	form.appendChild(nameInput)

	document.querySelector(".modal-body").appendChild(form)

	return form
}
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
