let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");
//generate comp random choice
const genCompChoice=()=>{
    const options=["rock", "paper", "scissors"];
    //rock,paper,scissors
    //to generate random no.(1,2,3)
    const randIndx=Math.floor(Math.random()*3);
    return options[randIndx];
}
//draw game
const drawGame=()=>{
    //console.log("game was draw");
    msg.innerText="game was draw!, play again";
    msg.style.backgroundColor="rgb(69, 69, 8)";
}

//to show who is the winner
const showWinner=(userWin, userChoice, compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        //console.log("You win!");   //backend
        msg.innerText=`You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="purple";
    }
    else{
        console.log("You lose!");
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText=`you lose! ${compChoice} beats Your ${userChoice}`;  //changing msg
        msg.style.backgroundColor="red";
    }
}
//playing
const playgame=(userChoice)=>{
    console.log("user choice= ",userChoice);
    //generate comp random choice
    const compChoice=genCompChoice();
    console.log("comp choice= ",compChoice);

    //winning fight
    //draw condition
    if(userChoice===compChoice){
        //drawgame
        drawGame();
    }
    else{
        let userWin=true;   //track whether user wins or not
        if(userChoice==="rock"){
            //compChoice---scissors or paper
            userWin=compChoice==="paper" ? false:true;
        }
        else if(userChoice==="paper"){
            //compChoice---rock or scissors 
            userWin=compChoice==="scissors" ? false:true;
        }
        else{   //userchoice===scissors
            //compChoice---rock or paper
            userWin=compChoice==="rock" ? false:true;
        }
        //now user win is decided so, we can now show winner
        showWinner(userWin, userChoice, compChoice);
    }

}
choices.forEach((choice)=>{
    // console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");

        //console.log("choice was clicked", userChoice);
        playgame(userChoice)
    });
});