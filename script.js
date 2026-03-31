for (let i = 1; i <= 20; i++)
     {console.log(i);}
/*task 1.3*/
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 16, 17, 18, 19, 20];

for (let i = 0;i < numbers.length; i++ ) {const number= numbers[i];
if (number % 3===0) {console.log("eple");}
else if (number % 5 ===0) { console.log("kake");}
else {console.log (number); } }


/*task 1.4*/


const titleElement = document.getElementById("title");
titleElement.innerText="Hello, JavaScript";

/* Task 1.5 */



function changeDisplay() {
  let box = document.getElementById("magic");
  box.style.display = "none";
}

function changeVisibility() {
  let box = document.getElementById("magic");
  box.style.display = "block";
  box.style.visibility = "hidden";
}

function reset() {
  let box = document.getElementById("magic");
  box.style.display = "block";
  box.style.visibility = "visible";

}

  /* Task 1.6 */
  let technologies = ["HTML", "CSS", "JAVASCRIPT", "REACT", "NODE.JS"]

for (let i = 0; i < technologies.length; i++) {
  let item = document.createElement("li");   
  item.innerText = technologies[i];          
  list.appendChild(item);                    
}
