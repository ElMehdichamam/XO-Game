const card=document.querySelectorAll(".card")
const result=document.getElementById("result")
let turn="X"
let tab=[]
card.forEach(card => {
	card.addEventListener("click",()=>{
       if(turn==="X" && card.textContent===""){
		result.textContent="O Turn"
		card.textContent="X"
		turn="O"
	   }
	   else if(turn==="O" && card.textContent===""){
		result.textContent="X Turn"
		card.textContent="O"
		turn="X"
	   }
	   win();
	})
});
function win(){
	for(let i=1;i<=9;i++){
		tab[i]=document.getElementById("item"+i).textContent;
	}
	if(tab[1]&&tab[1]===tab[2] && tab[2]===tab[3]) helper(tab[1]);
	if(tab[4]&&tab[4]===tab[5] && tab[5]===tab[6]) helper(tab[4]);
	if(tab[7]&&tab[7]===tab[8] && tab[8]===tab[9]) helper(tab[7]);

	if( tab[1]&& tab[1]===tab[5] && tab[5]===tab[9]) helper(tab[1]);
	if( tab[3]&& tab[3]===tab[5] && tab[5]===tab[7]) helper(tab[3]);

	if( tab[1]&&tab[1]===tab[4] && tab[4]===tab[7]) helper(tab[1]);
	if( tab[2]&&tab[2]===tab[5] && tab[5]===tab[8]) helper(tab[2]);
	if( tab[3]&&tab[3]===tab[6] && tab[6]===tab[9]) helper(tab[3]);
}
function helper(winner){
	result.textContent=winner+" won!";
	setTimeout(() => {
    location.reload();
  }, 1500); 
}

