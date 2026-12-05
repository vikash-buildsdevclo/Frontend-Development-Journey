var btn = document.querySelector('button');
var main = document.querySelector('main');

btn.addEventListener('click', function() {
var div = document.createElement('div');
var r = Math.random()*360;
var x = Math.random() * 100;
var y = Math.random() * 100;
var c1 = Math.floor(Math.random() * 256);
var c2 = Math.floor(Math.random() * 256);
var c3 = Math.floor(Math.random() * 256);
div.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
div.style.height = '100px';
div.style.width = '100px';
div.style.position = 'absolute';
div.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
div.style.left = x + '%';
div.style.top = y + '%';
div.style.rotate = r + 'deg';
main.appendChild(div);
});

var btn = document.querySelector('button')
var main = document.querySelector('main')

var arr = [
    'Hey! I am Vikash',
    'Prashant is Best.',
    'Anubhav is handsome',
    'VIshal bhaiya is great.',
    'JS is Love',
    'Keep practicing Vikash',
]

btn.addEventListener('click', function() {

    var h1 = document.createElement('h1')

    var x = Math.random() * 80
    var y = Math.random() * 80
    var rot = Math.random() * 360
    var scl = Math.random() * 3
    var a = Math.floor(Math.random() * arr.length)

    h1.innerHTML = arr[a]

    h1.style.position = 'absolute'
    h1.style.color = 'white'
    h1.style.fontSize = '25px'
    h1.style.left = x + '%'
    h1.style.top = y + '%'
    h1.style.rotate = rot + 'deg'
    h1.style.scale = scl
    h1.style.zIndex = '2'

    main.appendChild(h1)
});
