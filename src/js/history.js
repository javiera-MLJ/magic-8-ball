import { requireLogin, loadUserPanel } from "./auth.js";

function loadHistory() {
    let history = JSON.parse(localStorage.getItem("history")) || [];
    const historyDiv = document.getElementById("history");

    historyDiv.innerHTML = "";

    const header = document.createElement("div");
    header.classList.add("history-header");
    header.innerHTML = `
        <div class="history-question"><strong>Question</strong></div>
        <div class="history-answer"><strong>Answer</strong></div>
        <div class="history-date"><strong>Date</strong></div>
        <div class="history-action"><strong>Action</strong></div>
    `;
    historyDiv.appendChild(header);

    history.forEach((item, index) => {
    const card = document.createElement("div");
    card.classList.add("history-card");

    const q = document.createElement("div");
    q.classList.add("history-question");
    q.textContent = item.question;

    const a = document.createElement("div");
    a.classList.add("history-answer");
    a.textContent = item.answer;

    const d = document.createElement("div");
    d.classList.add("history-date");
    d.textContent = new Date(item.date).toLocaleString();

    const action = document.createElement("div");
    action.classList.add("history-action");
    
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delete-btn");

    delBtn.addEventListener("click", () => {
        history.splice(index, 1);
        localStorage.setItem("history", JSON.stringify(history));
        loadHistory();
    });

    action.appendChild(delBtn);

    card.appendChild(q);
    card.appendChild(a);
    card.appendChild(d);
    card.appendChild(action);

    historyDiv.appendChild(card);
    });
}
document.addEventListener("DOMContentLoaded", loadHistory);
requireLogin();
loadUserPanel();