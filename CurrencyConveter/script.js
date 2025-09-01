// https://github.com/fawazahmed0/exchange-api/blob/main/README.md  click on this link to find api
// const BASE_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json";
const BASE_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns=document.querySelectorAll(".dropdown select ");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".message-container");

for(let select of dropdowns){
    for (currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText= currCode;
        newOption.value =currCode;
        if(select.name==="from"&& currCode=== "USD"){
            newOption.selected="selected";
        }
        else if(select.name==="to"&& currCode=== "INR"){
            newOption.selected="selected";
        }
        select.append(newOption);
         
        select.addEventListener("change",(evt)=>{
            updateFlag(evt.target);
        })

    }
}

const updateFlag=(element)=>{
     let currCode=element.value;
     let countryCode=countryList[currCode];
     let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;    
     //target element select hai soo we have to get parent of select element that is jo bhi haiii uski helo se img ko select karma hai 
     let img=element.parentElement.querySelector("img");
     img.src=newSrc;
    }



btn.addEventListener("click", async(evt) =>{
    evt.preventDefault();  //used to remove the default function of button that is refresh when we click button 
    let amount= document.querySelector(".amount input");
    let amtVal= amount.value;
    console.log(amtVal);
    if(amtVal==="" || amtVal < 1){
        amtVal=1;
        amount.value="1";
    }
// 
    // console.log(fromCurr.value.toLowerCase(),toCurr.value.toLowerCase());

    const URL =`${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response =await fetch(URL);
    let data =await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    let finalAmount =(amtVal * rate).toFixed(2);
    msg.innerText= `${amtVal} ${fromCurr.value} =${finalAmount} ${toCurr.value}`;

    // console.log(data);

})



