const display = document.getElementById("display")

function sendTodisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function del(){
    var input = document.getElementById("display");
  input.value = input.value.substring(0, input.value.length - 1);
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }
}