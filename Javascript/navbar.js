const loginBtn = document.querySelector("#loginBtn")
const registerBtn = document.querySelector("#registerBtn")
const logoutBtn = document.querySelector("#logoutBtn")

if (sessionStorage.getItem("loggedInUsrusername") !== null) {
    loginBtn.style.display = "none"
    registerBtn.style.display = "none"
    logoutBtn.style.display = "inline-block"
} else {
    loginBtn.style.display = "inline-block"
    registerBtn.style.display = "inline-block"
    logoutBtn.style.display = "none"
}

logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem("loggedInUsrusername")

    window.location.href = "index.html"
})