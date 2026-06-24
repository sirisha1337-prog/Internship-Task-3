const questions = [
{
question:"Which language runs in a web browser?",
answers:["Java","C","Python","JavaScript"],
correct:3
},
{
question:"HTML stands for?",
answers:[
"Hyper Text Markup Language",
"HighText Machine Language",
"Hyper Transfer Language",
"Home Tool Markup Language"
],
correct:0
},
{
question:"CSS is used for?",
answers:[
"Styling",
"Database",
"Programming",
"Networking"
],
correct:0
}
];

let currentQuestion=0;
let score=0;

const question=document.getElementById("question");
const answers=document.getElementById("answers");
const nextBtn=document.getElementById("nextBtn");
const result=document.getElementById("result");
const progressBar=document.getElementById("progressBar");

function loadQuestion(){

let q=questions[currentQuestion];

question.innerText=q.question;

answers.innerHTML="";

q.answers.forEach((answer,index)=>{

const btn=document.createElement("button");

btn.innerText=answer;

btn.onclick=()=>selectAnswer(index);

answers.appendChild(btn);

});

progressBar.style.width=
((currentQuestion)/questions.length)*100+"%";
}

function selectAnswer(index){

if(index===questions[currentQuestion].correct){
score++;
}

Array.from(answers.children).forEach(btn=>{
btn.disabled=true;
});
}

nextBtn.addEventListener("click",()=>{

currentQuestion++;

if(currentQuestion<questions.length){
loadQuestion();
}
else{
showResult();
}
});

function showResult(){

question.style.display="none";
answers.style.display="none";
nextBtn.style.display="none";

progressBar.style.width="100%";

result.innerHTML=
`🎉 Quiz Finished!<br>Your Score: ${score}/${questions.length}`;
}

async function getJoke(){

try{

const response=await fetch(
"https://official-joke-api.appspot.com/random_joke"
);

const data=await response.json();

document.getElementById("joke").innerText=
`${data.setup} 😂 ${data.punchline}`;

}
catch{

document.getElementById("joke").innerText=
"Failed to load joke.";
}
}

function saveFeedback(){

const input=
document.getElementById("feedbackInput");

const list=
document.getElementById("feedbackList");

if(input.value!==""){

const li=document.createElement("li");

li.innerText=input.value;

list.appendChild(li);

input.value="";
}
}

function startQuiz(){

document.getElementById("quiz")
.scrollIntoView({
behavior:"smooth"
});
}

loadQuestion();

