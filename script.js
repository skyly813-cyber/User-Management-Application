import { fetchData, sendData } from "./fetchData.js"
import { formFactory } from "./formFactory.js"
const remoteUrl = "https://easy-simple-users-rest-api.onrender.com/api/users"
const localUrl = "./response.json"

let selectedUserIndex = null
const alert = document.querySelector(".alert")
const spinner = document.querySelector(".spinner-border")
const usersContainer = document.getElementById("users-container")

let users = []

const loadData = async () => {
	spinner.classList.remove("d-none")
	try {
		const data = await fetchData(remoteUrl)
		if (data) {
			spinner.classList.add("d-none")
			users = data.data
			displayUsers(users)
			addEventListeners()
		}
	} catch (error) {
		spinner.classList.add("d-none")
		alert.classList.remove("d-none")
		alert.classList.add("alert-danger")
		alert.innerHTML = `Failed to load data: ${error.message}`
	}
}

const addEventListeners = () => {
	const editButtons = document.querySelectorAll(".btn-secondary")
	editButtons.forEach((button, index) => {
		button.addEventListener("click", () => {
			selectedUserIndex = index
			const user = users[index]
			const modalBody = document.querySelector(".modal-body")
			modalBody.innerHTML = ""
			const form = formFactory()
			modalBody.appendChild(form)
			document.getElementById("userName").value = user.name
			document.getElementById("userAge").value = user.age
			document.getElementById("userImage").value = user.avatar_url
			document.getElementById("userGender").value = user.gender
		})
	})
}

document.querySelector(".btn-primary").addEventListener("click", () => {
	if (selectedUserIndex === null) return

	const updatedName = document.getElementById("userName").value
	const updatedAge = document.getElementById("userAge").value
	const updatedImage = document.getElementById("userImage").value
	const updatedGender = document.getElementById("userGender").value

	const updatedUser = {
		name: updatedName,
		age: updatedAge,
		avatar_url: updatedImage,
		gender: updatedGender
	}

	const userId = users[selectedUserIndex].id
	const updateUrl = `${remoteUrl}/${userId}`

	sendData(updateUrl, updatedUser)
		.then(() => {
			users[selectedUserIndex] = {
				...users[selectedUserIndex],
				...updatedUser
			}
			displayUsers(users)
			addEventListeners()
			const modal = bootstrap.Modal.getInstance(document.getElementById("exampleModal"))
			modal.hide()
		})
		.catch((error) => {
			alert.classList.remove("d-none")
			alert.classList.add("alert-danger")
			alert.textContent = `Failed to update user: ${error.message}`
		})
})

const displayUsers = (localUsers) => {
	if (!localUsers || localUsers.length === 0) {
		alert.classList.remove("d-none")
		alert.classList.add("alert-danger")
		alert.textContent = "No users found."
		return
	}

	usersContainer.innerHTML = ""

	localUsers.forEach((user) => {
		usersContainer.innerHTML += `
		<article class="card pb-3">
			<div class="card-image p-3">
				<img src="${user.avatar_url}" alt="${user.name}" height="254px" class="card-img-top object-fit-contain" />
				<span class="card-title">${user.name}</span>
			</div>
			<div class="card-content">
				<ul class="list-group">
					<li class="list-group-item"><strong>Name: </strong>${user.name}</li>
					<li class="list-group-item"><strong>Age: </strong>${user.age}</li>
					<li class="list-group-item"><strong>Gender: </strong>${user.gender}</li>
				</ul>
				<button data-bs-target="#exampleModal" data-bs-toggle="modal" class="btn btn-secondary m-2">Edit</button>
			</div>
		</article>
		`
	})
}

loadData()