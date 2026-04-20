let userName = document.getElementById("fullName");
let email = document.getElementById("email");
let password = document.getElementById("password");
let phone = document.getElementById("phone");
let emailOperator = document.getElementById("email.operator");

function getValues() {
if (userName.value && email.value && password.value && phone.value ) {
     console.log("Full Name: " + userName.value);
    console.log("Email: " + email.value + emailOperator.innerText);
    console.log("password: " + password.value);
    console.log("Phone: " + phone.value);
}else{
    alert("Please fill in all the fields.");
}

}
