const ball = document.getElementById("magic-ball");
ball.addEventListener("click", askQuestion);

async function askQuestion() {
    try {
        const resYesNo = await fetch("https://yesno.wtf/api");
        const dataYesNo = await resYesNo.json();
        
        document.getElementById("magic-ball").textContent = dataYesNo.answer.toUpperCase();
        
        const quoteDiv = document.getElementById("quote");

        const resQuote = await fetch("https://dummyjson.com/quotes/random");
        const dataQuote = await resQuote.json();

        quoteDiv.innerHTML = `
            <h3>Suggestion</h3>
            <p>${dataQuote.quote}</p>
        `;

        const question = document.getElementById("question").value;

        const entry = {
            question,
            answer: dataYesNo.answer,
            date: new Date().toISOString()
        };

        let history = JSON.parse(localStorage.getItem("history")) || [];
        history.push(entry);

        localStorage.setItem("history", JSON.stringify(history));

    } catch (error) {
        console.error("Error calling APIs:", error);
    }
}





