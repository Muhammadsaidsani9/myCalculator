 import { pagebuttons, nonMathbuttons } from "./pageButtons.js";


			let renderpage='';
//function that generate the buttons and rendered them on the page
			pagebuttons.forEach((button)=>{
				let className=button.type ==='number'?'js-digit-button button-style-css':'js-operator button-style-css';
			let generatehtml=`
	
				<button class="${className} "
		>${button.value}</button>`
		renderpage+=generatehtml;
		
			})
			let buttonbElement=document.querySelector('.javsprac');
			buttonbElement.innerHTML=renderpage;



// function that generate nonmathoperation button and render them on page

		let	renderpageNonOperation='';

 nonMathbuttons.forEach((nonperation)=>{
	let className=nonperation.type ==='entity'?'js-entityButton button-style-css':'js-update-buttons  button-style-css';
	let generatehtml=`<button class="${className}">${nonperation.value}</button>`
	renderpageNonOperation+=generatehtml;
	
})

document.querySelector('.js-operator-update').innerHTML=renderpageNonOperation;

//function that add event listener to all the pagebuttons
document.querySelectorAll('.js-digit-button, .js-operator')
.forEach((button) =>{
	button.addEventListener('click',(event) =>{
		
		if(button.classList.contains('js-digit-button')){
			insertNumber(button.innerHTML);
		}else{
			insertOPERATOR(button.innerHTML);
		}
		
	
event.preventDefault();
	}
)
})

// a function that used keyboard to insert the number
  let expresSion='';
  let inputBv=document.querySelector('.js-input-button');
inputBv.addEventListener('keydown', (event)=>{
	const key=event.key;
	if(!isNaN(key)){
		insertNumber(key);
	}
	else if (['*','+','-','/'].includes(key)){
insertOPERATOR(key);

	}
	else if (event.key ==='Enter'){
		calculate();
	}else if(event.key ==='Delete'){
		reSet();
	}
	else if(event.key === 'Backspace'){
		reMove();
	}
	event.preventDefault();

})

//function that addeventlisnter to reset and calculate buttons
document.querySelectorAll('.js-update-buttons, .js-entityButton').
forEach((nondigitbutton)=>{
nondigitbutton.addEventListener('click',()=>{

 if(nondigitbutton.classList.contains('js-entityButton')){
			reMove();
		}
	else if  (nondigitbutton.innerHTML === '='){
			calculate();
	}
	
	
	else if (nondigitbutton.innerHTML === 'c'){
		reSet();
	
	}
	  
})
})




// the function that insert the numbers and oprators using the buttons
function insertNumber(value) {
	
expresSion+=value;
inputBv.value=expresSion;
}
function insertOPERATOR(operators){

	expresSion+= ' ' + operators +' ' ;
	inputBv.value=expresSion;

}

	
// it uswed to calculate the mathematical operations


  function calculate(){
	let result;
	try {
		result=eval(expresSion);
		inputBv.value=result;
	}catch(e){
		inputBv.value='error';
	}
	
	expresSion=result;
	
console.log(inputBv.value);
	
}
// function that reset all the input in the input field
  function reSet(){
	expresSion=' ';
	inputBv.value=expresSion;
}
  function reMove(){
	expresSion=expresSion.slice(0,-1);
	inputBv.value=expresSion;
}