import { requireLogin, loadUserPanel } from "./auth.js";

function loadResponses() {
    let responses = JSON.parse(localStorage.getItem("magic-ball")) || ["Yes", "No"];
    const responsesDiv = document.getElementById("responses");

    responsesDiv.innerHTML = "";

    const header = document.createElement("div");
    header.classList.add("responses-header");
    header.innerHTML = `
        <div class="responses-answer"><strong>Responses</strong></div>
        <div class="history-action"><strong>Action</strong></div>
    `;
    responsesDiv.appendChild(header);

    responses.forEach((resp, index) => {
        const row = document.createElement("div");
        row.classList.add("responses-row");
        row.innerHTML = `
            <div class="responses-answer">${resp}</div>
        `;

        const action = document.createElement("div");
        action.classList.add("responses-action");

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.classList.add("delete-btn");

        delBtn.addEventListener("click", () => {
            deleteResponse(index);
        });

        action.appendChild(delBtn);
        row.appendChild(action);
        responsesDiv.appendChild(row);
    });
}
function addResponses() {
    const input = document.getElementById("response");
    const newResponse = input.value.trim();

    if (newResponse) {
        let responses = JSON.parse(localStorage.getItem("magic-ball")) || ["Yes", "No"];

        if (!responses.some(r => r.toLowerCase() === newResponse.toLowerCase())) {
            responses.push(newResponse);
            localStorage.setItem("magic-ball", JSON.stringify(responses));
            loadResponses(); 
        } else {
            alert("This answer is already on the list.");
        }

        input.value = "";
    }
}
function deleteResponse(index) {
    let responses = JSON.parse(localStorage.getItem("magic-ball")) || ["Yes", "No"];
    responses.splice(index, 1); 
    localStorage.setItem("magic-ball", JSON.stringify(responses));
    loadResponses(); 
}

document.addEventListener("DOMContentLoaded", () => {
    loadResponses();

    const input = document.getElementById("response");
    const addBtn = document.getElementById("add-btn");

    addBtn.addEventListener("click", addResponses);

    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            addResponses();
        }
    });
});
requireLogin();
loadUserPanel();