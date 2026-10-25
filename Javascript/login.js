function processInput(event) {

    if (event) event.preventDefault();

    const usernameInput = document.querySelector("#UserNameInput");
    const passwordInput = document.querySelector("#PassWordInput");


    const username = usernameInput.value;
    const password = passwordInput.value;

    // Reset all error spans first
    document.querySelector("#UsernameError").textContent = "";
    document.querySelector("#PasswordError").textContent = "";

    let hasError = false;

    if (username === "") {
        document.querySelector("#UsernameError").textContent = "Missing username";
        hasError = true;
    }
    if (password === "") {
        document.querySelector("#PasswordError").textContent = "Missing password";
        hasError = true;
    }
    if (hasError) return;

    const success = login();

    // 3. Redirect immediately
    if (success) {
        window.location.href = "index.html";
    }

}


function login() {
    //Get
    let username = document.getElementById("UserNameInput").value;

    // Check If user account exists
    if (localStorage[username] === undefined) {
        document.getElementById("loginFailure").innerHTML = "Username Not found. Do you have an account?"
        return false;
    } else {
        let usrObj = JSON.parse(localStorage[username]);
        let password = document.getElementById("PassWordInput").value;
        if (password === usrObj.password) {
            document.getElementById("loginPara").innerHTML = usrObj.username + "logged in.";
            document.getElementById("loginFailure").innerHTML = "";
            sessionStorage.loggedInUsrusername = usrObj.username;
            return true
        } else {
            document.getElementById("loginFailure").innerHTML = "Password not correct.Please try again.";
            return false
        }
    }
}