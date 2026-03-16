const quotes = [
    { text: "The best way to predict the future is to create it.", author: "Peter Drucker"},
    { text: "People will never forgot how you made them feel.", author: "Maya Angelou"},
    { text: "To be yourself.... is the greatest accomplishment.", author: "Ralph Waldo Emerson"},
    { text: "To live is the rarest thing in the world. Most people exist, that is all", author: "Oscar Wilde"},
    { text: "Be kind, for everyone you meet is fighting a hard battle.", author: "Plato"},
    { text: "The unexamined life is not worth living.", author: "Socrates"},
    { text: "You miss 100% of the shots you do not take.", author: "Wayne Gretzky"},
    { text: "Dream big and dare to fail.", author: "Norman Vaughan"},
    { text: "Do what you can, with you have, where you are.", author: "Theodore Roosevelt"},
    { text: "Being Different from others does not mean to be differnet from society", author: "Mr.Sulav"}
];

const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");
const generateBtn = document.getElementById("button");

generateBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];

     quoteText.textContent = `"${randomQuote.text}"`;
    quoteAuthor.textContent = `— ${randomQuote.author}`;
});