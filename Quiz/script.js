const conatiner = document.querySelector('.container');
const questionBox = document.querySelector('.question');
const choicesBox = document.querySelector('.choices');
const nextBtn = document.querySelector('.nextBtn');


//make an array of objects that store the questions, choices, and answers
const quiz =[
    {
        question: "Q.1 What is the capital of France?",
        choices: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: "Paris"
    },
    {
        question: "Q.2 What is the largest planet in our solar system?",
        choices: ["Earth", "Jupiter", "Saturn", "Mars"],    
        answer: "Jupiter"
    },
    {
        question: "Q.3 What is the chemical symbol for water?",
        choices: ["H2O", "CO2", "O2", "NaCl"],
        answer: "H2O"
    },
    {
        question: "Q.4 Who wrote 'To Kill a Mockingbird'?",
        choices: ["Harper Lee", "Mark Twain", "Ernest Hemingway", "F. Scott Fitzgerald"],
        answer: "Harper Lee"
    },
    {
        question: "Q.5 What is the capital of Japan?",
        choices: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
        answer: "Tokyo"
    },
    {
        question: "Q.6 What is the largest mammal in the world?",
        choices: ["Elephant", "Blue Whale", "Giraffe", "Great White Shark"],
        answer: "Blue Whale"
    },
    {
        question: "Q.7 What is the main ingredient in guacamole?",
        choices: ["Tomato", "Avocado", "Onion", "Pepper"],
        answer: "Avocado"
    },
    {
        question: "Q.8 What is the capital of Australia?",
        choices: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        answer: "Canberra"
    },
    {
        question: "Q.9 What is the largest desert in the world?",
        choices: ["Sahara", "Gobi", "Kalahari", "Arabian"],
        answer: "Sahara"
    },
    {
        question: "Q.10 What is the chemical symbol for gold?",
        choices: ["Au", "Ag", "Fe", "Hg"],
        answer: "Au"
    }
];
//making  Variable 
let currentQuestionIndex = 0;
// Arrow function to show the question and choies
const showQuestion =() =>{
    // console.log("showQuestion called");
    const questionDetails = quiz[currentQuestionIndex];
    questionBox.textContent = questionDetails.question; 
     
    choicesBox.textContent = ""; // Clear previous choices
    for(let i=0;i<questionDetails.choices.length;i++){
        const currentChoice = questionDetails.choices[i];
        const choiceDiv = document.createElement('div');
        choiceDiv.textContent = currentChoice;
        choiceDiv.classList.add('choice');
        choicesBox.appendChild(choiceDiv);

        choiceDiv.addEventListener('click',()=>{
            if(choiceDiv.classList.contains('selected')){
                choiceDiv.classList.remove('selected');
            }
            else{
                choiceDiv.classList.add('selected');
            }
        })
    }
    // console.log(questionDetails);
}
       //function to check the answer
       const checkAnswer = () =>{
        const selectedChoice = document.querySelector('.choice.selected');
        if(selectedChoice.textContent === quiz[currentQuestionIndex].answer){
            alert("Correct Answer!");
        }
        else{
            alert("wrong Answer!")
        }
       }
    showQuestion();
nextBtn.addEventListener('click',()=>{
    checkAnswer();
    if(currentQuestionIndex < quiz.length){
          currentQuestionIndex++;
          showQuestion();
    }
})