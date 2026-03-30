const quotes = [
    "Be yourself; everyone else is already taken. — Oscar Wilde",
    "In the middle of every difficulty lies opportunity. — Albert Einstein",
    "It always seems impossible until it's done. — Nelson Mandela",
    "Happiness depends upon ourselves. — Aristotle",
    "Do one thing every day that scares you. — Eleanor Roosevelt",
    "Dream big and dare to fail. — Norman Vaughan",
    "I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best",
    "So many books, so little time.",
    "A room without books is like a body without a soul.",
    "You only live once, but if you do it right, once is enough."
];

var lastIndex = -1;

function newQuote() {
   var randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    }
    while (randomIndex === lastIndex);

    lastIndex = randomIndex;
    document.getElementById("quote").textContent = quotes[randomIndex];
}