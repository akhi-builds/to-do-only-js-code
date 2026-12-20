const rootElm = document.getElementById("root")
const inputElm = document.createElement("input")
const buttonElm = document.createElement("button")
const ulElm = document.createElement("ul")
const messageElm = document.createElement("p")
// let flag = true
const colors = ["red", "green", "blue", "orange", "purple"]
let colorIndex = 0
buttonElm.textContent = "add todo"
inputElm.setAttribute("type", "text")
inputElm.setAttribute("placeholder", "enter your to do")
const brElm = document.createElement("br")
buttonElm.style.marginTop = "10px"
buttonElm.addEventListener("mouseenter", () => {
  buttonElm.style.background = "red"
})
buttonElm.addEventListener("mouseleave", () => {
  buttonElm.style.background = "gray"
})
rootElm.appendChild(inputElm)
rootElm.appendChild(brElm)
rootElm.appendChild(buttonElm)
rootElm.appendChild(messageElm)
rootElm.appendChild(ulElm)       


buttonElm.addEventListener("click", () => {
  if (!inputElm.value) {
    messageElm.textContent = "enter a valid todo"
    messageElm.style.fontSize = "12px"
    messageElm.style.color = "red"
    return;
    
    

    // alert("enter a todo name")
    // return;
  }

  const liElm = document.createElement("li")
  liElm.textContent = inputElm.value
  // liElm.style.color = `${flag ? "red" : "green"}`

  // Assign color serially
  liElm.style.color = colors[colorIndex]
  ulElm.appendChild(liElm)
  // flag = !flag

  // move to the next color
  colorIndex = (colorIndex + 1) % colors.length;
  inputElm.value = ""
 messageElm.textContent = null
})
// console.log((4+ 1) % 5);

// console.log(inputElm)
// console.log("inputElm")                                 

