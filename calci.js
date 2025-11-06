let display = document.getElementById("display");
let currentDisplay ='';
const buttons = document.querySelectorAll('.button');
let darkBtn = document.getElementById("darkModeBtn");
let history =[];
const historyList = document.getElementById("historyList");


//for darkmode
darkBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    darkBtn.innerText = "☀️";
  } else {
    darkBtn.innerText = "🌙 ";
  }

});


//for history



function appendvalue(val){

    currentDisplay+=val;
    display.value = currentDisplay;
}



function calculate(){
    try{
        let result = eval(currentDisplay);
        display.value = result;

        history.push(currentDisplay + "=" +result);
        updatehistory();

        currentDisplay = result.toString();

    }
    catch{
        display.value ="Error";
        currentDisplay="";
    }


}
function updatehistory(){
    historyList.innerHTML="";
    history.slice(-5).forEach(item =>{
        let li = document.createElement("li");
        li.innerText = item;
        li.addEventListener("click",()=>{
            currentDisplay=item.split("=") [1].trim();
            display.value = currentDisplay;
        });
        historyList.appendChild(li);
    });
}
function cleardisplay(){
    currentDisplay="";
    display.value="";
}
function backspace(){
    currentDisplay = currentDisplay.slice(0,-1);
    display.value = currentDisplay;
}














//main workling


 buttons.forEach((btn)=> {
    
 
btn.addEventListener('click',function(){
    const value = btn.textContent;
    if (value == 'C'){
        currentDisplay = '';
    }
    else if (value === '=')
    {
        try{ let result = eval(currentDisplay);
            display.value = result;

            history.push(currentDisplay +"="+result);
            updatehistory();
            currentDisplay=result.toString();
        }
        catch {
            display.value='Error';
            currentDisplay='';
        }
    }
    else if (value === '⌫') {
    currentDisplay = currentDisplay.slice(0, -1);
}
else if(value ==='%'){
    try{
        currentDisplay=(eval(currentDisplay) /100).toString();
    }
    catch{
        currentDisplay='Error';
    }
}else if(value === "√") {
    currentDisplay = Math.sqrt(eval(currentDisplay)).toString();
} 
else if(value === "x²") {
    currentDisplay = Math.pow(eval(currentDisplay),2).toString();
} 
else if(value === "sin") {
    currentDisplay = Math.sin(eval(currentDisplay) * Math.PI/180).toString(); // degree
} 
else if(value === "cos") {
    currentDisplay = Math.cos(eval(currentDisplay) * Math.PI/180).toString();
} 
else if(value === "tan") {
    currentDisplay = Math.tan(eval(currentDisplay) * Math.PI/180).toString();
} 
else if(value === "log") {
    currentDisplay = Math.log10(eval(currentDisplay)).toString();
}
else if(value ==="∧"){
    currentDisplay += "&&";
    display.value += " ∧ ";
}else if(value ==="v"){
    currentDisplay += "||";
    display.value += " v ";
}else if(value ==="¬"){
    currentDisplay += "!";
    display.value += " ¬ ";
}
     
else{
        currentDisplay += value;
    }
    
    
document.querySelector('#display').value = currentDisplay;
});
 });
 

