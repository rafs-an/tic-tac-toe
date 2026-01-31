document.addEventListener("DOMContentLoaded",()=>{  

let container = document.querySelector(".container");
let boxes = document.querySelectorAll(".box");
let buttx = document.querySelector("#x");
let butto = document.querySelector("#o");
let select = document.querySelector("#sel");
let winner = document.querySelector("#win");
let reset = document.querySelector("#rst");

 

let fmove; 
let smove;
let currplayer;


buttx.addEventListener("click",()=>{

      fmove= `x`;
      smove = `o`;

      console.log("move x");

      buttx.disabled = true;
      butto.disabled = true;

      if(fmove===`x`) {select.textContent=`x will make the 1st move`;}

      return fmove;
});


butto.addEventListener("click",()=>{
    fmove = `o`;
    smove =`x`;

    console.log(`move o`);

    butto.disabled = true;
    buttx.disabled = true;

    if(fmove===`o`) {select.textContent=`o will make the 1st move`;}

    return fmove;
});

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(box.textContent===""){
            box.textContent = fmove;
            box.style.pointerEvents = "none";// disables the box with text content

            currplayer = fmove;
            fmove = smove;
            smove = currplayer;

            if((boxes[0].textContent === currplayer && boxes[1].textContent === currplayer && boxes[2].textContent === currplayer  || 
                boxes[0].textContent === currplayer && boxes[3].textContent === currplayer && boxes[6].textContent === currplayer  || 
                boxes[0].textContent === currplayer && boxes[4].textContent === currplayer && boxes[8].textContent === currplayer || 
                (boxes[3].textContent === currplayer && boxes[4].textContent === currplayer && boxes[5].textContent === currplayer ||
                 boxes[6].textContent === currplayer && boxes[7].textContent === currplayer && boxes[8].textContent === currplayer ||
                 boxes[0].textContent === currplayer && boxes[3].textContent === currplayer && boxes[6].textContent === currplayer ||
                 boxes[1].textContent === currplayer && boxes[4].textContent === currplayer && boxes[7].textContent === currplayer ||
                 boxes[2].textContent === currplayer && boxes[5].textContent === currplayer && boxes[8].textContent === currplayer ||
                 boxes[0].textContent === currplayer && boxes[4].textContent === currplayer && boxes[8].textContent === currplayer ||
                 boxes[2].textContent === currplayer && boxes[4].textContent === currplayer && boxes[6].textContent === currplayer))
               )

                {winner.textContent = `yey! ${currplayer} wins!! `; 
                boxes.forEach((box) => {box.style.pointerEvents = "none"});}//disables all the boxes after winning the game 

            else if ([...boxes].every(box=> box.textContent !== ""))
                 {winner.textContent= `it's a tie :<`;
                      boxes.forEach((box)=> {box.style.pointerEvents = "none"});   
            };

       }

    });

    
});

reset.addEventListener("click",()=>{
  boxes.forEach((box)=>{
    box.textContent="";//removes texts from all boxes
    box.style.pointerEvents= "auto";//enables the buttons
  });

  winner.textContent="";
  select.textContent="wanna try again?:3";
  fmove = smove = currplayer = null;
  buttx.disabled = false;
  butto.disabled = false;

});



});




