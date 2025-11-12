const cardArray = [
    {
        name:'cheeseburger',
        img: 'images/cheeseburger.png'
    },
    {
        name:'fries',
        img: 'images/fries.png'
    },
    {
        name:'hotdog',
        img: 'images/hotdog.png'
    },
    {
        name:'ice-cream',
        img: 'images/ice-cream.png'
    },
    {
        name:'milkshake',
        img: 'images/milkshake.png'
    },
    {
        name:'pizza',
        img: 'images/pizza.png'
    },
        {
        name:'cheeseburger',
        img: 'images/cheeseburger.png'
    },
    {
        name:'fries',
        img: 'images/fries.png'
    },
    {
        name:'hotdog',
        img: 'images/hotdog.png'
    },
    {
        name:'ice-cream',
        img: 'images/ice-cream.png'
    },
    {
        name:'milkshake',
        img: 'images/milkshake.png'
    },
    {
        name:'pizza',
        img: 'images/pizza.png'
    }
]
 
cardArray.sort(() => 0.5 - Math.random())
    
// console.log(cardArray);

const gridDisplay = document.querySelector('#grid')
const resultDisplay = document.querySelector('#result')
// console.log(gridDisplay);
let cardsChosen = [];
let cardsChosenIds = [];
const cardsWon = [];
const cards = [];

function createBoard() {
    for (let i = 0; i < cardArray.length; i++) {
        const card = document.createElement('img');
        card.addEventListener('click',flipCard)
        card.setAttribute('src', 'images/blank.png')
        card.setAttribute('data-id', i);
        gridDisplay.appendChild(card)
        // console.log(card, i);
        
    }

}

createBoard();

function checkMatch() {
    const cards = document.querySelectorAll('img');
    console.log(cards);
    
    const optionOneId = cardsChosenIds[0];
    const optionTwoId = cardsChosenIds[1];

    console.log('check for match');

    if(optionOneId === optionTwoId){
        cards[optionOneId].setAttribute('src', 'images/blank.png');
        cards[optionTwoId].setAttribute('src', 'images/blank.png');
        alert('you have clicked the same image');
        cardsChosen = [];
    cardsChosenIds = [];

    } else if(cardsChosen[0] === cardsChosen[1]){
        alert('you have found a match!');
        // cards[cardsChosenIds[0]].setAttribute('src', 'images/white.png');
        // cards[cardsChosenIds[1]].setAttribute('src', 'images/white.png');
        // cards[cardsChosenIds[0]].removeEventListener('click', flipCard);
        // cards[cardsChosenIds[1]].removeEventListener('click', flipCard);
        cards[optionOneId].setAttribute('src', 'images/white.png');
        cards[optionTwoId].setAttribute('src', 'images/white.png');
        cards[optionOneId].removeEventListener('click', flipCard);
        cards[optionTwoId].removeEventListener('click', flipCard);

        cardsWon.push(cardsChosen);
    } 
else {
            cards[optionOneId].setAttribute('src', 'images/blank.png');
            cards[optionTwoId].setAttribute('src', 'images/blank.png');
            // alert('sorry try again!');

    }
    resultDisplay.textContent = cardsWon.length
    cardsChosen = [];
    cardsChosenIds = [];

    if(cardsWon.length == cardArray.length/2) {
        resultDisplay.innerHTML = 'congratulations you have found them all'
    }

}

function flipCard() {
    const cardId = this.getAttribute('data-id')
    cardsChosenIds.push(cardId)
    console.log(cardsChosenIds);
    
    // console.log(cardId, 'clicked');
    cardsChosen.push(cardArray[cardId].name)
    console.log(cardsChosen);
    this.setAttribute('src', cardArray[cardId].img)

    if(cardsChosen.length === 2) {
        setTimeout( checkMatch, 500)
    }
    }






