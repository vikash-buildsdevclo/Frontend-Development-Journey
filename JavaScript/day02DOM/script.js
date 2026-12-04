// var btn = document.querySelector("button");
// var box = document.querySelector("#box");

// btn.addEventListener("click", function() {
//  var c1 =  Math.floor(Math.random() * 256);
//     var c2 =  Math.floor(Math.random() * 256);
//     var c3 =  Math.floor(Math.random() * 256);
// box.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
// box.innerHTML = `rgb(${c1}, ${c2}, ${c3})`;
// });


// var arr = ['vedant','sachin','souvik','sumit','ankit','satwik'];
// var btn = document.querySelector("button");
// btn.addEventListener("click", function() {
//     var a = Math.floor(Math.random() * arr.length);
// console.log(arr[a]);
// });
var arr = [
    {
team:'CSK',
primary:'yellow',
secondary:'blue',
captain:'MS Dhoni',
trophy:'IPL 2010, IPL 2011, IPL 2018, IPL 2021',

}, 
{
team:'RCB',
primary:'red',
secondary:'blue',
captain:'Faf du Plessis',
trophy:'two-time win  (2025, 2026)',

    
}, 
{
team:'MI',
primary:'blue',
secondary:'gold',
captain:'Rohit Sharma',
trophy:'five-time win (2013, 2015, 2017, 2019, 2020)',

    
}, 
{
    team:'KKR',
    primary:'purple',
    secondary:'gold',
    captain:'Shreyas Iyer',
    trophy:'two-time win (2012, 2014)',



}, 
{
team:'DC',
primary:'blue',
secondary:'red',
captain:'David Warner',
trophy:'one-time win (2008)',

}, 
{
team:'SRH',
primary:'orange',
secondary:'grey',
captain:'Aiden Markram',
trophy:'one-time win (2016)',

}, 
{
team:'RR',
primary:'pink',
secondary:'blue',
captain:'Sanju Samson',
trophy:'one-time win (2008)',

},
 {
team:'LSG',
primary:'yellow',
secondary:'blue',
captain:'KL Rahul',
trophy:'one-time win (2022)',

 },
  {
team:'GT',
primary:'blue',
secondary:'silver',
captain:'Hardik Pandya',
trophy:'one-time win (2022)',

  }, 
  {
team:'PBKS',
primary:'red',
secondary:'black',
captain:'Shikhar Dhawan',
trophy:'no win yet',

  },
   {
team:'DC',
primary:'blue',
secondary:'red',
captain:'David Warner',
trophy:'one-time win (2008)',

   }];

var btn = document.querySelector("button");
var h1 = document.querySelector("h1");
var main = document.querySelector("main");
btn .addEventListener("click", function() {

var winner = arr[Math.floor(Math.random() * arr.length)];
h1.innerHTML = winner.team;
h1.style.color = winner.secondary;
main.style.backgroundColor = winner.primary;



});
var btn = document.querySelector("#start");
var guessBtn = document.querySelector("#guess");

var h1 = document.querySelector("h1");
var h2 = document.querySelector("#message");
var main = document.querySelector("main");

var winner = null;
var selectedTeam = null;

// START BUTTON

btn.addEventListener("click", function() {

    winner = arr[Math.floor(Math.random() * arr.length)];

    h1.innerHTML = winner.team;

    h1.style.color = winner.secondary;

    main.style.backgroundColor = winner.primary;

    h2.innerHTML = "Predict the IPL 2026 Winner!";

    selectedTeam = null;

});

// GUESS BUTTON

guessBtn.addEventListener("click", function() {

    if (winner === null) {
        h2.innerHTML = "First click Start!";
        return;
    }

    if (selectedTeam === null) {
        selectedTeam = prompt("Enter your IPL team (CSK, MI, RCB, KKR, SRH, RR, DC, LSG, GT, PBKS)");

        if (selectedTeam === null) return;

        selectedTeam = selectedTeam.toUpperCase().trim();
    }

    if (!arr.some(team => team.team === selectedTeam)) {
        h2.innerHTML = "Invalid Team! Try Again.";
        selectedTeam = null;
        return;
    }

    if (selectedTeam === winner.team) {
        h2.innerHTML = "🎉 Congratulations! Correct Guess!";
    } else {
        h2.innerHTML = "❌ Wrong Guess! Winner was " + winner.team;
    }

    selectedTeam = null;
    winner = null;

});