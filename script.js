let randomNum;
let userInput = document.getElementById("input");
let chanceLable = document.getElementById("lable");
const testBtn = document.getElementById("btn");
let limit = 0;
let numChances = 5;
let levels = document.getElementById("levels");
let maxValue;
const logArea = document.getElementById("log");
const resetButton = document.getElementById("resetBtn");
const loseSound = new Audio("crowd-boo.mp3");
const winSound = new Audio("cheering.mp3");

levels.addEventListener("change", (e) => {
    let choose = e.target.value;
    if(choose === "Easy") {
        maxValue = 30;
        chanceLable.textContent = `Guess a number between 1 and ${maxValue}( ${numChances} chances left): `;
    } else if(choose === "Normal") {
        maxValue = 60;
        chanceLable.textContent = `Guess a number between 1 and ${maxValue}( ${numChances} chances left): `;
    } else if(choose === "Hard") {
        maxValue = 100;
        chanceLable.textContent = `Guess a number between 1 and ${maxValue}( ${numChances} chances left): `;
    }
    randomNum = Math.floor(Math.random() * maxValue) + 1;
});

testBtn.addEventListener("click", () => {
    let userInputNum = parseInt(userInput.value);
    if(!isNaN(userInputNum)) {
        numChances--;
        chanceLable.textContent = `Guess a number between 1 and ${maxValue}( ${numChances} chances left): `;
        limit++;
        if(userInputNum < randomNum) {
            logArea.value += `go upper (your last guess was: ${userInputNum})\n`;
        } else if(userInputNum > randomNum) {
            logArea.value += `go lower (your last guess was: ${userInputNum})\n`;
        } else if(userInputNum === randomNum) {
            logArea.value += `nice done! you Won (try more difficult level)\n`;
            winSound.play();
            testBtn.disabled = true;
            return;
        }
        if(limit === 5) {
            logArea.value += `The correct answer is ${randomNum}. you lose. try again!`;
            loseSound.play();
            testBtn.disabled = true;
            return;
        }
        userInput.value = "";
        levels.disabled = true;
    } else {
        logArea.value += `Please enter a number!\n`;
    }
    
});

resetButton.addEventListener("click", () => {
    numChances = 5;
    userInput.value = "";
    logArea.value = "";
    testBtn.disabled = false;
    levels.disabled = false;
    limit = 0;
    const level = levels.value;
    let max = 30;
    if(level === "Easy") max = 30;
    else if(level === "Normal") max = 60;
    else if(level === "Hard") max = 100;

    randomNum = Math.floor(Math.random() * max) + 1;
    chanceLable.textContent = `Guess a number between 1 and ${max} (${numChances} chances left):`;

})
