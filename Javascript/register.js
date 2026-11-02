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

    // Reset all error spans first
    document.querySelector("#UsernameError").textContent = "";
    document.querySelector("#PasswordError").textContent = "";
    document.querySelector("#EmailError").textContent = "";
    document.querySelector("#AddressError").textContent = "";

    let hasError = false;

    if(username === ""){
        document.querySelector("#UsernameError").textContent = "Missing username";
        hasError = true;
    }
    if(password === ""){
        document.querySelector("#PasswordError").textContent = "Missing password";
        hasError = true;
    }
    if(email === ""){
        document.querySelector("#EmailError").textContent = "Missing email";
        hasError = true;
    }
    if(address === ""){
        document.querySelector("#AddressError").textContent = "Missing Address";
        hasError = true;
    }

    if(hasError) return;

    storeUser();
}

function storeUser(){

    var usrObj = {};
    usrObj.username = document.getElementById("UserNameInput").value;
    usrObj.password = document.getElementById("PassWordInput").value;
    usrObj.email = document.getElementById("EmailInput").value;
    usrObj.address = document.getElementById("AddressInput").value;

    // check if username already exists
    if (localStorage.getItem(usrObj.username) !== null){
       document.getElementById("Result").innerHTML = "<b>Username already exists!!!</b>";

       return;
    }

    // store user
    localStorage[usrObj.username] = JSON.stringify(usrObj);

    // get leaderboard
    let leaderboard = JSON.parse(localStorage.getItem('rioLeaderboard')) || [];

    // add new player with 0 points
    leaderboard.push({
        username: usrObj.username,
        score: 0
    });

    // save leaderboard
    localStorage.setItem('rioLeaderboard', JSON.stringify(leaderboard));

    // inform user of result
    document.getElementById("Result").innerHTML = "<b>Registration successful.</b>";
}