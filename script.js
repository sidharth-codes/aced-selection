
const joinBtn = document.querySelector('.hero button'); 
const menuItems = document.querySelectorAll('.menu li');
const cards = document.getElementsByClassName('card'); 


joinBtn.addEventListener('click', function () {
    alert('Welcome to ACED!');
});


for (let i = 0; i <= menuItems.length - 1; i++) { 
    menuItems[i].addEventListener('click', function () {
        console.log('Clicked:', menuItems.innerText); 
    });
}


for (let i = 0; i < cards.length; i++) {
    cards[i].innerHTML = cards[i].innerText + "<p>Explore more</p>";
    cards[i].style.backgroundColor = randomColor; 
}


function randomColor() {
    const colors = ['red', 'blue', 'green'];
    return colors[Math.floor(Math.random() * colors.length)];
}


let index = 0;

const titles = [
    "Welcome to ACED",
    "Learn. Build. Grow.",
    "Innovate Together"
];

setInterval(function () {
    document.querySelector('.hero h2').innerText = titles[index];
    index++;
    if (index >= titles.length) {
        index = 0;
    }
}, 2000);


const input = document.createElement('input');
input.type = "text";

document.body.appendChild(input);

input.addEventListener('keyup', function (e) {
    if (e.keyCode == 13) {
        console.log(input.value.toUppercase()); 
    }
});
