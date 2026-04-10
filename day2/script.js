//html elemnt ko select kro
const colorDisplay=document.getElementById('color-code');

const button = document.getElementById('change-btn');

// random hex geneate kre k fnction
function getRandomColor(){
    const r= Math.floor(Math.random()*256);
    const g= Math.floor( Math.random() * 256);
     const b= Math.floor(Math.random()*256);
    
      

     const hexColor='#'+
     // padstart string k sath , m extra character add krna 
     //  to string hexxadecimal m amap krne   k leya
     
     r.toString(16).padStart(2,'0')+
     g.toString(16).padStart(2,'0')+
     b.toString(16).padStart(2,'0');

      return hexColor.toUpperCase();


}
function getcolor(){

    button.addEventListener('click',function(){

    

  const newcolor=getRandomColor();
document.body.style.backgroundColor = newcolor;
colorDisplay.textContent = newcolor;
  console.log("New Color:" , newcolor);



    })
}

getcolor()

