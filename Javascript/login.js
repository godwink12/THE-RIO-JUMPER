function processInput() {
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
}