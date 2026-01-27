const btnEl = document.querySelector(".btn")
const inputEl = document.getElementById("input")
const copyEl = document.querySelector(".fa-copy");
const alertContainer = document.querySelector(".alert-container");
document.addEventListener("DOMContentLoaded", ()=>{
btnEl.addEventListener("click", ()=>{
createPassword()
})
copyEl.addEventListener("click", ()=>{ 
    copyPassword()
    alertContainer.classList.remove("active");
})
})
function createPassword(){
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLength = 14;
    let password = ""
    for(let index = 0; index < passwordLength; index++) {
        const randomNumber = Math.floor(Math.random() * chars.length);
        password += chars.substring(randomNumber, randomNumber +1);
         
    }
    inputEl.value = password;
    alertContainer.innerText = password +  "copied!";
}
function copyPassword(){
    inputEl.select();
    inputEl.setSelectionRange(0, 9999);
    navigator.clipboard.writeText(inputEl.value);
    alertContainer.innerText = "Password Copied!";
}