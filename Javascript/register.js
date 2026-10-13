
// regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;


function processInput(){
    const usernameInput = document.querySelector("#UserNameInput");
    const passwordInput = document.querySelector("#PassWordInput");
    const emailInput = document.querySelector("#EmailInput");
    const addressInput = document.querySelector("#AddressInput");


    const username = usernameInput.value;
    const password = passwordInput.value;
    const email = emailInput.value;
    const address = addressInput.value;

    console.log(`Username: ${username}; password: ${password}; email: ${email}; address: ${address}`);


    // Hold error messages

    let errorString = "";

    const feedbackPara = document.querySelector("#FeedbackPara");
    feedbackPara.innerHTML = ""; // Reset Feedback


    // Logic

    if(username === ""){
        errorString += "<p>Missing username</p>"
    }
    if(password === ""){
        errorString += "<p>Missing password</p>"
    }
    if(email === ""){
        errorString += "<p>Missing email</p>"
    }
    if(address === ""){
        errorString += "<p>Missing Address</p>"
    }
    if(errorString.length > 0){
        feedbackPara.innerHTML = errorString;
        return;
    }
}