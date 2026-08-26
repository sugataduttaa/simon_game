let gameSeq=[];
let userSeq=[];

let level=0;
let startgame=false;
// let btn=document.querySelector(".box");
let h2=document.querySelector("h2");

let btns=["red","blue","yellow","green"];
let startbtn=document.querySelector("#gamestart");
startbtn.addEventListener("click",function(){
  if(startgame==false)
  {
    startgame=true;
     startbtn.style.display = "none"; 
    levelup();
  }
});

function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`Level: ${level}`;
    gameEngine();
}

function gameEngine(){
    let r_indx=Math.floor(Math.random()*4);
    let btn_color=btns[r_indx];
    let r_btn=document.querySelector(`.${btn_color}`); 
    flash1(r_btn);
    gameSeq.push(btns[r_indx]);
    console.log(`game: ${gameSeq}`);
}

function flash1(btn)
{
    btn.classList.add("gameflash")
    setTimeout(function(){
      btn.classList.remove("gameflash");    
    },300);
    
}
function flash2(btn)
{
    btn.classList.add("userflash")
    setTimeout(function(){
      btn.classList.remove("userflash");    
    },300);
    
}

let allbtns=document.querySelectorAll(".box");

for(btn of allbtns)
    {
        btn.addEventListener("click",userclick);
    }

function userclick()
    {
        let btn_color=this.getAttribute("id");
        // console.log(btn_color);
        userSeq.push(btn_color);
        console.log(`user: ${userSeq}`);
        flash2(this);
        let idx=userSeq.length-1;
        seqCheck(idx);

    }

    function seqCheck(idx)
    {  
        if(gameSeq[idx]==userSeq[idx])
        {
            if(userSeq.length==gameSeq.length)
           {
             setTimeout(levelup,1000);
            }
        }
        else
            {
            gameOver();
            }
    }

    function gameOver()
    {
        h2.innerHTML=`Game over! your score is: <b>${level}</b> 
        <br> press play again button to start the game!`;

        let body=document.querySelector("body");
        body.classList.add("gameover");
        setTimeout(function(){
            body.classList.remove("gameover");
        },300);
        print_hightest_score();
         startbtn.style.display = "inline-block";
         startbtn.innerText="play again"; 
        reset();
    }
    function print_hightest_score()
    {
      let h3=document.querySelector("h3");
      h3.innerHTML=`High score: <b>${level}</b>`
    }

    function reset()
    {
     startgame=false;
     gameSeq=[];
     userSeq=[];
     level=0;
    }


