const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");


form.addEventListener("submit", function(e){
    e.preventDefault();
    checkRequired([username, email, password, confirmPassword]);
    if (email.value.trim() !== "") checkEmail(email);
    if (password.value !== "") checkPasswordLength(password);
    if (confirmPassword.value !== "") checkPasswordsMatch(password, confirmPassword);
});
function checkRequired(inputArray){
    let isValid = true;
    inputArray.forEach(input => {
        if(input.value.trim()===""){
            showError(input, `${formatFieldName(input)} is required`);
            isValid = false;
        } else{
            showSuccess(input);
        }
    });
    return isValid;
}

function formatFieldName(input){
    if (input.id === "confirmPassword") return "Confirm password";
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

function checkEmail(input) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(input.value.trim())) {
        showError(input, "Enter a valid email address");
        return false;
    }
    showSuccess(input);
    return true;
}

function checkPasswordLength(input) {
    if (input.value.length < 6) {
        showError(input, "Password must be at least 6 characters");
        return false;
    }
    showSuccess(input);
    return true;
}

function checkPasswordsMatch(passwordInput, confirmationInput) {
    if (passwordInput.value !== confirmationInput.value) {
        showError(confirmationInput, "Passwords do not match");
        return false;
    }
    showSuccess(confirmationInput);
    return true;
}

function showError(input, message){
    const formGroup = input.parentElement
    formGroup.className = "form-group error"
    const small = formGroup. querySelector("small")
    small.innerText = message

}

function showSuccess(input){
    const formGroup = input.parentElement
    formGroup.className = "form-group success" ;

}