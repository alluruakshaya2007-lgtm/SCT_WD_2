const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const themeBtn = document.getElementById("themeBtn");
const body = document.body;

/* ==========================
   Display Functions
========================== */

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

/* ==========================
   Factorial
========================== */

function factorial(){

    try{

        let num = Number(eval(display.value));

        if(num < 0){
            display.value = "Error";
            return;
        }

        let result = 1;

        for(let i=1;i<=num;i++){
            result *= i;
        }

        addToHistory(
            `${num}!`,
            result
        );

        display.value = result;

    }
    catch{
        display.value = "Error";
    }
}

/* ==========================
   Calculate
========================== */

function calculate(){

    try{

        let expression = display.value;

        if(expression.trim() === ""){
            return;
        }

        let result = eval(expression);

        if(
            result === Infinity ||
            isNaN(result)
        ){
            display.value = "Error";
            return;
        }

        addToHistory(
            expression,
            result
        );

        display.value = result;

    }
    catch{

        display.value = "Error";
    }
}

/* ==========================
   History
========================== */

function addToHistory(expression,result){

    const now = new Date();

    const dateTime =
        now.toLocaleDateString() +
        " " +
        now.toLocaleTimeString();

    const historyItem =
    document.createElement("div");

    historyItem.classList.add(
        "history-item"
    );

    historyItem.innerHTML = `
        <small>${dateTime}</small>
        <br>
        <strong>${expression}</strong>
        <br>
        = ${result}
    `;

    historyList.prepend(
        historyItem
    );

    saveHistory();
}

function clearHistory(){

    historyList.innerHTML = "";

    localStorage.removeItem(
        "calculatorHistory"
    );
}

/* ==========================
   Local Storage
========================== */

function saveHistory(){

    localStorage.setItem(
        "calculatorHistory",
        historyList.innerHTML
    );
}

function loadHistory(){

    const saved =
    localStorage.getItem(
        "calculatorHistory"
    );

    if(saved){
        historyList.innerHTML = saved;
    }
}

loadHistory();

/* ==========================
   Theme Toggle
========================== */

themeBtn.addEventListener(
    "click",
    () => {

        if(
            body.classList.contains(
                "dark"
            )
        ){

            body.classList.remove(
                "dark"
            );

            body.classList.add(
                "light"
            );

            themeBtn.innerHTML =
                "☀️";
        }

        else{

            body.classList.remove(
                "light"
            );

            body.classList.add(
                "dark"
            );

            themeBtn.innerHTML =
                "🌙";
        }
    }
);

/* ==========================
   Keyboard Support
========================== */

document.addEventListener(
    "keydown",
    (event)=>{

        const key =
            event.key;

        if(
            (key >= "0" &&
             key <= "9")
             ||
             key === "+"
             ||
             key === "-"
             ||
             key === "*"
             ||
             key === "/"
             ||
             key === "."
             ||
             key === "("
             ||
             key === ")"
        ){

            appendValue(key);
        }

        else if(
            key === "Enter"
        ){

            calculate();
        }

        else if(
            key === "Backspace"
        ){

            deleteLast();
        }

        else if(
            key === "Escape"
        ){

            clearDisplay();
        }
    }
);

/* ==========================
   Extra Scientific Shortcuts
========================== */

function insertPI(){
    appendValue("Math.PI");
}

function insertE(){
    appendValue("Math.E");
}

function square(){
    display.value =
        `(${display.value})**2`;
}

function squareRoot(){
    display.value =
        `Math.sqrt(${display.value})`;
}