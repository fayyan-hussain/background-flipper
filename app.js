let colors = [
  "green",
  "red",
  "blue",
  "yellow",
  "skyblue",
  "lightblue",
  "gray",
  "purple",
  "pink",
  "black",
  "orange",
  "white",
  "brown",
  "lightbrown",
  "margenda",
  "teal",
  "cyan",
];

function changeColor() {
    
    let randomNum  = Math.floor(Math.random() * colors.length)
    let text = document.getElementById("colorName")
    let sc = document.getElementById("qwert")


//   function changeColor()
//   👉 Jab ye function call hoga:
      //   random color choose hoga
      //   background change hoga

    


  let bodyTag = document.getElementsByTagName("body")[0];

if(colors[randomNum] === "black"){
    text.style.color = "white"; 
    sc.style.color = "white";}
else if (colors[randomNum] === "white"){
    text.style.color = "black";
    sc.style.color = "black"; } 
else if (colors[randomNum] === "white"){
    text.style.color = "black";
    sc.style.color = "black"; } 
else if (colors[randomNum] === "red"){
    text.style.color = "yellow";
    sc.style.color = "yellow"; } 
else if (colors[randomNum] === "yellow"){
    text.style.color = "red";
    sc.style.color = "red"; } 
else if (colors[randomNum] === "green"){
    text.style.color = "blue";
    sc.style.color = "blue"; } 
else if (colors[randomNum] === "blue"){
    text.style.color = "green";
    sc.style.color = "green"; } 





  // if(bodyTag.style.backgroundColor === "black"){
  //   text.style.color = "white"
  // }
  

  console.log(bodyTag.style.backgroundColor)
  console.log(bodyTag.style.backgroundColor == "black")
  bodyTag.style.backgroundColor = colors[randomNum];
  text.innerText = colors[randomNum]
  text.style.textTransform = "uppercase" 
}
