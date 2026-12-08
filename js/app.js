const basicOptions=[...document.querySelectorAll(".basic-option")];
const premiumOptions=[...document.querySelectorAll(".premium-option")];
const selectionMessage=document.querySelector("#selectionMessage");

function bindRadioCards(options,groupName){
  options.forEach(option=>{
    const input=option.querySelector('input[type="radio"]');
    input.addEventListener("change",()=>{
      if(!input.checked)return;
      options.forEach(item=>{
        const selected=item.querySelector("input").checked;
        item.classList.toggle("selected",selected);
      });
      if(groupName==="premium"){
        selectionMessage.textContent=`${input.value} workspace selected`;
      }
    });
  });
}
bindRadioCards(basicOptions,"basic");
bindRadioCards(premiumOptions,"premium");
