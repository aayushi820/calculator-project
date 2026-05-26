function appear(value){
    const display=document.getElementById("display");
    display.value+=value;
}
function result(){
    const display=document.getElementById("display");
    try{
        const result=display.value.replace(/x/g,"*").replace(/÷/g,"/").replace(/%/g,"/100");
        display.value=eval(result);
}
    catch(err){
        alert("Invalid Input");
    }
}
function clearDisplay(){
    const display=document.getElementById("display");
    display.value="";
}
function lastCharacter(){
    const display=document.getElementById("display");
    display.value=display.value.slice(0,-1);
}