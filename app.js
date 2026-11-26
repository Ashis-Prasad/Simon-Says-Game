let body=document.querySelector("body");
let line0=document.querySelector("#line0")
let heading2=document.querySelector("#line1");
let line2=document.querySelector("#line2");
let red=document.querySelector(".red");
let green=document.querySelector(".green");
let blue=document.querySelector(".blue");
let yellow=document.querySelector(".yellow");

let game_seq=[];
let user_seq=[];
let score=0;
let started=false;
let level=0;
let highest_score=0;

document.addEventListener("keypress", function(){
    if(started==false){
        started=true;
        user_seq = [];
        game_seq=[];
        level=0;
        score=0;
        levelup();
        console.log("game started");
        line2.innerText="";
    } 
});

function rand_color(){
    let rand_num=Math.floor(Math.random()*4)+1;
    if(rand_num==1){
        return red;
    }
    else if(rand_num==2){
        return green;
    }
    else if(rand_num==3){
        return blue;
    }
    else{
        return yellow;
    }
}

function followup(){
    for(let i=0;i<game_seq.length;i++){
        setTimeout(()=>{
            game_seq[i].classList.add("flash");
            setTimeout(()=>{
            game_seq[i].classList.remove("flash");
            },300);
        },i*500); 
    }
}

function btnflash(){
    let selected_color=rand_color();
    game_seq.push(selected_color);
    selected_color.classList.add("flash");
    setTimeout(()=>{
    selected_color.classList.remove("flash");
    },400);
}

function levelup(){
    level+=1;
    heading2.innerText=`Level ${level}`;
    followup();
    if(game_seq.length>0){
        setTimeout(()=>{
        btnflash();
        },game_seq.length*500);
    }
    else{
        btnflash();
    }
};

red.addEventListener("click",function(){
    user_seq.push(red);
    check_ans();
});
green.addEventListener("click",function(){
    user_seq.push(green);
    check_ans();
});
blue.addEventListener("click",function(){
    user_seq.push(blue);
    check_ans();
});
yellow.addEventListener("click",function(){
    user_seq.push(yellow);
    check_ans();
});

function check_ans(){
    if(game_seq[user_seq.length-1]==user_seq[user_seq.length-1]){
        if(game_seq.length==user_seq.length){
            user_seq=[];
            setTimeout(()=>{
                score++;
                levelup()
            },500);
        };
    }
    else{
        if(highest_score>0){
        line0.innerHTML=`Your highest score was ${highest_score}`;
        }
        heading2.innerHTML=`Your score is <b>${score}<b>`;
        if(score>highest_score){
            highest_score=score;
        }
        line2.innerText="Press any key to restart the game!";
        body.classList.add("wrong_ans_flash");
        setTimeout(()=>{
            body.classList.remove("wrong_ans_flash");
        },100);
        started=false;
    };
};