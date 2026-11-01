// get the buttons
const loginBtn = document.querySelector("#loginBtn")
const registerBtn = document.querySelector("#registerBtn")
const logoutBtn = document.querySelector("#logoutBtn")

// check if the user is logged in
if (sessionStorage.getItem("loggedInUsrusername") !== null) {

    // hide login and register buttons
    loginBtn.style.display = "none"
    registerBtn.style.display = "none"
    logoutBtn.style.display = "inline-block"

} else {

    // show login and register buttons
    loginBtn.style.display = "inline-block"
    registerBtn.style.display = "inline-block"
    logoutBtn.style.display = "none"
}

// when the logout button is clicked
logoutBtn.addEventListener("click", () => {

    // remove the logged in user
    sessionStorage.removeItem("loggedInUsrusername")

    // go back to the home page
    window.location.href = "index.html"
})