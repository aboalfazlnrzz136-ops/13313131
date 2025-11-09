const Question = [
    {
        question: "کدام حیوان بزرگترین حیوان دنیاست ؟",
        Answers : [
            {text: "کوسه", correct: false},
            {text: "وال ابی", correct:true },
            {text: "فیل", correct:false},
            {text: "زرافه", correct: false},
        ],
     },
    {
        question: "کدام درخت نماد صلح است ؟",
        Answers : [
            {text: "سرو", correct: false},
            {text: "زیتون", correct:true },
            {text: "سیب", correct:false},
            {text: "نارنج", correct: false},
        ],
     },
    {
        question: "کدام حشره بیشترین طول عمر را دارد ؟",
        Answers : [
            {text: "ملخ", correct: false},
            {text: "عنکبوت", correct:false },
            {text: "پشه", correct:false},
            {text: "مورچه", correct: true},
        ],
     },
    {
        question: "کوچکترین واحد ساختمان بدن انسان کدام است؟",
        Answers : [
            {text: "سلول", correct: true},
            {text: "ژن", correct:false },
            {text: "مولکول", correct:false},
            {text: "عصب", correct: false},
        ],
     },

];

let questionElemnt = document.getElementById("qustion")
let answerButton = document.getElementById("answer-button")
let question_box = document.querySelector("qustion_box")
let scores = document.getElementById("scores")
let nextButton = document.getElementById("next-btn")
let nickenameuser = document.getElementById("username")

let curentQuestionIndex=0
let score=0


let username=prompt("plz enter your username or nickname")
nickenameuser.innerHTML=username

function startQuiz() {

    curentQuestionIndex=0
    score=0

}
function showQuestion() {
    let curentQuestion=Question[curentQuestionIndex]
    let questionNo= curentQuestionIndex+1
    questionElemnt.innerHTML=questionNo+"."+curentQuestion.question
}
