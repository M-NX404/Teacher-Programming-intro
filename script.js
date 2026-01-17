const quotes = [
    "A good teacher explains. A great teacher inspires.",
    "Programming is learned by writing, not watching.",
    "Discipline in code reflects discipline in thinking.",
    "A teacher shapes minds long after classes end."
];

function changeQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
}
