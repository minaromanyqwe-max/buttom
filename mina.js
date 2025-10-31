
var quotes = [
    {
        quote: "Be yourself; everyone else is already taken.",
        author: "Oscar Wilde"
    },
    {
        quote: "A room without books is like a body without a soul.",
        author: "Marcus Tullius Cicero"
    },
    {
        quote: "So many books, so little time.",
        author: "Frank Zappa"
    },
    {
        quote: "You only live once, but if you do it right, once is enough.",
        author: "Mae West"
    },
    {
        quote: "In three words I can sum up everything I've learned about life: it goes on.",
        author: "Robert Frost"
    }
];
// 2. تحديد عناصر HTML
var quoteText = document.getElementById('quote-text');
var quoteAuthor = document.getElementById('quote-author');
var newQuoteBtn = document.getElementById('new-quote-btn');
function generateQuote() {
    var randomIndex = Math.floor(Math.random() * quotes.length);
    var randomQuote = quotes[randomIndex];
    quoteText.textContent = randomQuote.quote;
    quoteAuthor.textContent =-randomQuote.author;
}
newQuoteBtn.addEventListener('click', generateQuote);
generateQuote();


