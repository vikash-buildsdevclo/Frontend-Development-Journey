//var h1 = document.querySelector("h1");
//selection
// querySelector is used to select the first element that matches a specified CSS selector(s) in the document. In this case, it selects the first <h1> element in the HTML document and assigns it to the variable h1.
// getSelector is used to select all elements that match a specified CSS selector(s) in the document. In this case, it selects all <h1> elements in the HTML document and assigns them to the variable h1Elements.
// querySelectorAll is used to select all elements that match a specified CSS selector(s) in the document. In this case, it selects all <h1> elements in the HTML document and assigns them to the variable h1Elements.
//changing 
//  var h1 = document.querySelector("h1")
//  h1.innerHTML = 'Hello, DOM!'
 //textContent is used to set or return the text content of the specified node, and all its descendants. In this case, it sets the text content of the <h1> element to 'Hello, DOM!'.   
 //innerHTML is used to set or return the HTML content (inner HTML) of an element. In this case, it sets the inner HTML of the <h1> element to 'Hello, DOM!'. 
 //h1.textContent ='Hello, DOM!'


//  var inc = document.querySelector("#inc");
// var dec = document.querySelector("#dec");
// var h1 = document.querySelector("h1");
// var a = 0;

// inc.addEventListener("click", function () {
//   a++;
//   h1.innerHTML = a;
// });
// dec.addEventListener("click", function () {
//   a--;
//   h1.innerHTML = a;
// });

var bulb = document.querySelector("#bulb");
var btn = document.querySelector("button");

var flag = 0;
btn.addEventListener("click", function () {
  if (flag == 0) {
    bulb.style.backgroundColor = "yellow";
    console.log("on");
    flag = 1;   

  }else {
    bulb.style.backgroundColor = "transparent";
    console.log("off");
    flag = 0;
  }
})
