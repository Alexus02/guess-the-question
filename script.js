function clearInputFields() {

    while (inputWord.firstChild) {
        inputWord.removeChild(inputWord.firstChild);
    }
}

function getInput(spaces){
    let inputArray=[];
    for (let i=0;i<spaces;i++){
        let inputElement=document.createElement('input');
        inputElement.setAttribute('type','text');
        inputElement.setAttribute('maxlength','1');
        inputElement.style.width='30px';
        inputElement.style.height='30px';
        inputElement.style.borderRadius='8px';
        inputElement.style.backgroundColor="#212936";
        inputElement.style.margin='0 5px';
        inputElement.style.textAlign='center';
        inputElement.style.color = '#F2F5F9';
        inputWord.appendChild(inputElement);
        inputArray.push(inputElement);
    }
    

    inputArray.forEach((element,index)=>{
        element.addEventListener('input',function(){
            if (element.value.length > 0 && index < spaces - 1){
                inputArray[index+1].focus();
            } else if (element.value.length > 0 && index === spaces - 1) {
                checkAnswer(inputArray);
            }
        });
        
 
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && element.value === '' && index > 0) {
                inputArray[index-1].focus();
            }
        });
    });
    return inputArray;
}

function checkAnswer(inputArray) {
    let userAnswer = '';
    inputArray.forEach(input => {
        userAnswer += input.value;
    });
    
    if (userAnswer.toLowerCase() === currentAnswer.toLowerCase()) {
        alert('Correct! Well done!');
        resetGameState();
    } else {
   
        triesLeft--;
        tryCountElement.textContent = triesLeft;
        

        lastMistake = userAnswer;
        updateMistakesDisplay();
        
        if (triesLeft <= 0) {
            alert(`Game over! The correct word was: ${currentAnswer}`);
            resetGameState();
        } else {

            inputArray.forEach(input => input.value = '');
            inputArray[0].focus();
        }
    }
}

function updateMistakesDisplay() {
    mistakesElement.textContent = lastMistake || 'None';
}

function resetGameState() {
    triesLeft = 5;
    tryCountElement.textContent = triesLeft;
    lastMistake = '';
    updateMistakesDisplay();
    
     clearInputFields();
    inputArray = getInput(currentAnswer.length);
}

function scrambleText(text) {
  return text
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
}

let question=document.querySelector('.question');
let inputWord=document.querySelector('.input');
let trialQuestions=["flower","example","guess","coding","develop"];
let tryCountElement = document.getElementById('try-count');
let mistakesElement = document.getElementById('mistakes');
let triesLeft = 5;
let lastMistake = ''; 

question.innerHTML=scrambleText(trialQuestions[0]);
let currentIndex=0;
let random=document.querySelector('.random');
let resetButton=document.querySelector('.reset');
let currentAnswer=trialQuestions[0]; 
let inputArray = [];

random.addEventListener('click',function(event){
    event.preventDefault(); 

    clearInputFields();
    

    currentIndex = Math.floor(Math.random() * trialQuestions.length);
    question.innerHTML = scrambleText(trialQuestions[currentIndex]);
    currentAnswer = trialQuestions[currentIndex];
    

    resetGameState();
});

document.addEventListener('DOMContentLoaded',function(){
    let spaces=trialQuestions[currentIndex].length;
    inputArray = getInput(spaces);
});

resetButton.addEventListener('click',function(event){
    event.preventDefault(); 
    
 
    resetGameState();
    

    question.innerHTML = scrambleText(currentAnswer);
});