// // import user  from "./app.js";
// // console.log(user);
// import king from "./app.js";
// console.log(king);
// // import { maths }   from "./app.js";
// // import { chem }   from "./app.js";
// // import {phy}   from "./app.js";
// // console.log(maths)
// // console.log(chem)
// // console.log(phy)
// import { maths , chem , phy   }   from "./app.js";
// console.log(maths , chem , phy)
// import second from './test.js'
// console.log(second)
// function add(a,b) {
//       return a + b ;
// }
// console.log(add(10,40));
// console.log(add(15,40));

// import hero from "./app.js";
// console.log(hero());

// var h1 = React.createElement('h1',{id:'hero'}, 'mai hu vikash ');
// var h2 = React.createElement('h2', {class:'heroin'}, 'mai hu Groot ');
// var div = React.createElement('div', null, [h1, h2]);

// var container = document.querySelector('#container');
// var root = ReactDOM.createRoot(container);
// root.render(div);
import parent from './parent.js';

const root = ReactDOM.createRoot(document.querySelector('#container'));
root.render(parent());