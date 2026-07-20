const display=document.getElementById("display");

// Add numbers/operators to the display 
function appendValue(value){
    display.value +=value;
}

// Clear the display
function clearDisplay(){
    display.value="";
}

// Delete the last character
function backspace(){
    display.value= display.value.slice(0,-1);
}

// Calculate the result
function calculate(){
    try{
        if(display.value.trim() === ""){
            return;
        }
        const result= eval(display.value);
        if(!isFinite(result)){
            display.value= "Error";
            return;
        }
        display.value=result;
    }
    catch(error){
        display.value = "Error";
    }
}

// Keyboard Support
document.addEventListener("keydown",function(event){
    const key= event.key;
    if(
        (key>="0" && key<="9") ||
        key==="+" ||
        key==="-" ||
        key==="*" ||
        key==="/" ||
        key==="." ||
        key==="%" 
    ){
        appendValue(key);
    }
    else if(key==="Enter"){
        calculate();
    }
    else if(key==="Backspace"){
        backspace();
    }
    else if(key==="Escape"){
        clearDisplay();
    }
});