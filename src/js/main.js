import {loadUserPanel } from "./auth.js";
const ball = document.getElementById("magic-ball");
const answerDiv = document.getElementById("answer"); 
ball.addEventListener("click", askQuestion);

async function askQuestion() {
    const questionInput = document.getElementById("question");
    const question = questionInput.value.trim();
    const quoteDiv = document.getElementById("quote");

    if (!question) {
        quoteDiv.innerHTML = `<p class="error">You must write a question first.</p>`;
        return;
    }

    try {
        const resYesNo = await fetch("https://yesno.wtf/api");
        const dataYesNo = await resYesNo.json();

        const useCustom = Math.random() < 0.5;
        const savedResponses =
        JSON.parse(localStorage.getItem("magic-ball")) || ["Yes", "No"];

        const finalAnswer = useCustom
            ? savedResponses[Math.floor(Math.random() * savedResponses.length)]
            : dataYesNo.answer;

        answerDiv.classList.add("active");
        ball.classList.remove("shaking");
        void ball.offsetWidth;
        ball.classList.add("shaking");
        setTimeout(() => {
            ball.classList.remove("shaking");
        }, 900);
        answerDiv.textContent = finalAnswer.toUpperCase();

        const resQuote = await fetch("https://dummyjson.com/quotes/random");
        const dataQuote = await resQuote.json();

        quoteDiv.innerHTML = `
            <h3>Suggestion</h3>
            <p>${dataQuote.quote}</p>
            <small>- ${dataQuote.author}</small>
        `;

            const entry = {
                question,
                answer: finalAnswer,
                source: useCustom ? "custom" : "api",
                date: new Date().toISOString()
            };

        let history = JSON.parse(localStorage.getItem("history")) || [];
        history.push(entry);

        localStorage.setItem("history", JSON.stringify(history));

        questionInput.value = "";

    } catch (error) {
        console.error("Error calling APIs:", error);

        quoteDiv.innerHTML = `
            <p class="error">Something went wrong. Try again.</p>
        `;
    }
}

loadUserPanel();


