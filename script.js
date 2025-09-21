const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const loaderEl = document.getElementById("loader");

const api_url = "https://dummyjson.com/quotes/random";
const colors = ["#FFADAD", "#FFD6A5", "#FDFFB6", "#CAFFBF", "#9BF6FF", "#A0C4FF", "#BDB2FF", "#FFC6FF"];

async function getQuote(url) {
    loaderEl.style.display = "block";
    quoteEl.style.display = "none";
    authorEl.style.display = "none";

    try {
        const response = await fetch(url);
        const data = await response.json();

        quoteEl.innerText = data.quote;
        authorEl.innerText = "- " + data.author;

        loaderEl.style.display = "none";
        quoteEl.style.display = "block";
        authorEl.style.display = "block";

        animateQuote();
        changeBg();
    } catch (err) {
        loaderEl.innerText = "Error fetching quote!";
        console.error(err);
    }
}


function animateQuote() {
    gsap.from("#quote", { opacity: 0, y: 20, duration: 0.6 });
    gsap.from("#author", { opacity: 0, y: 20, duration: 0.6, delay: 0.1 });
}


function changeBg() {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}


document.getElementById("new-quote").addEventListener("click", () => getQuote(api_url));

document.getElementById("copy").addEventListener("click", () => {
    navigator.clipboard.writeText(`${quoteEl.innerText} ${authorEl.innerText}`);
    alert("Quote copied! 😎");
});

document.getElementById("tweet").addEventListener("click", () => {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${quoteEl.innerText} ${authorEl.innerText}`;
    window.open(tweetUrl, "_blank");
});


getQuote(api_url);
