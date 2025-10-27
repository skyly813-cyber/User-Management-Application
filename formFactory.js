export const formFactory = () => {
	const form = document.createElement("form")

	const nameLabel = document.createElement("label")
	nameLabel.htmlFor = "userName"
	nameLabel.classList.add("form-label")
	nameLabel.textContent = "User's Name"

	const nameInput = document.createElement("input")
	nameInput.type = "text"
	nameInput.id = "userName"
	nameInput.classList.add("form-control")

	const ageLabel = document.createElement("label")
	ageLabel.htmlFor = "userAge"
	ageLabel.classList.add("form-label", "mt-3")
	ageLabel.textContent = "Age"

	const ageInput = document.createElement("input")
	ageInput.type = "number"
	ageInput.id = "userAge"
	ageInput.classList.add("form-control")

	const imageLabel = document.createElement("label")
	imageLabel.htmlFor = "userImage"
	imageLabel.classList.add("form-label", "mt-3")
	imageLabel.textContent = "Image URL"

	const imageInput = document.createElement("input")
	imageInput.type = "text"
	imageInput.id = "userImage"
	imageInput.classList.add("form-control")

	const genderLabel = document.createElement("label")
	genderLabel.htmlFor = "userGender"
	genderLabel.classList.add("form-label", "mt-3")
	genderLabel.textContent = "Gender"

	const genderInput = document.createElement("input")
	genderInput.type = "text"
	genderInput.id = "userGender"
	genderInput.classList.add("form-control")

	form.append(
		nameLabel, nameInput,
		ageLabel, ageInput,
		imageLabel, imageInput,
		genderLabel, genderInput
	)

	return form
}
