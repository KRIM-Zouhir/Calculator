const display = document.getElementById("display");

function AddToDisplay(input){
    display.value += input;
}

function CalculDiplay(){
    try{
        display.value = eval(display.value);

    }
    catch (error){
        display.value = error;
    }
}

function ClearDisplay(){
    display.value = "";
}