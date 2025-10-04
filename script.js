let userScore=0;
let CompScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");
const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const ranidx=Math.floor(Math.random()*3);
    return options[ranidx];
};
const drawGame=()=>{
    console.log("Game was draw");
    msg.innerText="Draw, Play Again!";
    msg.style.backgroundColor ="orange";
};
const showWinner=(userWin,UserChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        console.log("You Win!");
        msg.innerText=`You Win!! Your ${UserChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green"
    }
    else{
        CompScore++;
        compScorePara.innerText=CompScore;
        console.log("You loose");
        msg.innerText=`You lost. ${compChoice} beats your ${UserChoice}`;
        msg.style.backgroundColor="red"
    }
};

const playGame=(UserChoice)=>{
    console.log("user choice :",UserChoice);
    const compChoice=genCompChoice();
    console.log("comp choice:",compChoice);
    if(UserChoice===compChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(UserChoice==="rock"){
           userWin =compChoice==="paper"?false:true;
        }
        else if(UserChoice==="paper"){
            userWin=compChoice==="scissors"?false:true;
        }
        else if(UserChoice==="scissors"){
            userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin,UserChoice,compChoice);
    }
};

choices.forEach((choice)=>{
    console.log(choice)
    choice.addEventListener("click",()=>{
        const UserChoice=choice.getAttribute("id")
        // console.log("choice was clicked",UserChoice);
        playGame(UserChoice);
    });
});

