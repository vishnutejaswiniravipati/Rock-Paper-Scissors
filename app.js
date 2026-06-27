let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");

const computerChoice=()=>{
    const choices=["rock","paper","scissors"];
    const compChoice=choices[Math.floor(Math.random()*3)];
    return compChoice;
}

const drawGame=()=>{
    msg.innerText="It's a draw!";
    msg.style.backgroundColor="#081b31";
}

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`You win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText=`You lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}

const playGame=(userChoice)=>{
    let compChoice=computerChoice();
    if(userChoice===compChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoice=="rock"){
        //computerChoice:paper/scissors
        userWin=compChoice==="paper"?false:true;
        }
        else if(userChoice=="paper"){
        //computerChoice:rock/scissors
        userWin=compChoice==="scissors"?false:true;
        }
        else{
        //computerChoice:rock/paper
        userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin,userChoice,compChoice);
    }

}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
})