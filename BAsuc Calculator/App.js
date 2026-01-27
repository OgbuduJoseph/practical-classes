const buttonsEl = document.querySelectorAll("button");
const imputFieldEl = document.getElementById("result")
for (let i = 0; i < buttonsEl.length; i++){
    buttonsEl[i].addEventListener("click", ()=>{
        const buttonValue = buttonsEl[i].textContent;
        if(buttonValue === "C"){
            clearResult();
        } else if (buttonValue === "="){
            calculateResult();
        } else {
            appendValue(buttonValue);
        }
        
        });
    
    }

function clearResult(){
    imputFieldEl.value = "";
} 
function calculateResult(){
    imputFieldEl.value = eval(imputFieldEl.value);
}
function appendValue(buttonValue){
imputFieldEl.value += buttonValue;
}
