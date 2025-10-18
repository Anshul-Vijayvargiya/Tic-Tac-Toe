let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset");
let newgamebtn=document.querySelector(".newgame");
let mssgcontainer=document.querySelector(".msg-container");
let mssg = document.querySelector(".msg");


let turnO = true;
let count=0;

const winpattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
//reset game 

const resetgame=()=>{
    turnO=true;
    count=0;
    enableBoxes();
    mssgcontainer.classList.add("hide");
};



   


boxes .forEach((box)=>{
    box.addEventListener("click",()=>{
console.log("box was clicked");
if(turnO){
    box.innerText = "O";
    box.style.color="red";
    turnO=false;
} else {
    box.innerText="X";
    turnO=true;
}
box.disabled=true;
count++;



let iswinner = checkwinner();
if(count === 9 && ! iswinner){
gamedraw();
}
    });
});


const gamedraw = () => {
  mssg.innerText = `Game was a Draw.`;
  mssgcontainer.classList.remove("hide");
  disableBoxes();
};


const disableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
};


const showwinner = (winner)=>{
    mssg.innerText=` Congratulations! player ${winner} Wins 🎉 `;
    mssg.style.color="green";
    mssgcontainer.classList.remove("hide");
    disableBoxes();
};


const checkwinner =() =>{
    for(let pattern of winpattern){
        let pos1= boxes[pattern[0]].innerText;
         let pos2= boxes[pattern[1]].innerText;
          let pos3= boxes[pattern[2]].innerText;

          if(pos1!="" && pos2!=="" && pos3!=""){
if(pos1===pos2 && pos2===pos3){
    console.log("winner",pos1);
    showwinner(pos1);
    return true;
}
          }
    }
};


newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);
