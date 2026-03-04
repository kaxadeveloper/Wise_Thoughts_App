const quotes = [
    "Be the change that you wish to see in the world.",
    "Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that.",
    "Live as if you were to die tomorrow. Learn as if you were to live forever.",
    "We accept the love we think we deserve.",
    "Without music, life would be a mistake.",
    "Imperfection is beauty, madness is genius and it's better to be absolutely ridiculous than absolutely boring.",
    "There are only two ways to live your life. One is as though nothing is a miracle. The other is as though everything is a miracle.",
    "We are all in the gutter, but some of us are looking at the stars.",
    "I have not failed. I've just found 10,000 ways that won't work.",
    "Everything you can imagine is real."
];

const quoteElement = document.getElementById("quote");
const button = document.getElementById("btn");

function generateQuote() {
    quoteElement.style.opacity = 0;

    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteElement.textContent = quotes[randomIndex];
        quoteElement.style.opacity = 1;
    }, 300);
}

// Show random quote on page load
window.addEventListener("DOMContentLoaded", generateQuote);

// Generate new quote on button click
button.addEventListener("click", generateQuote);