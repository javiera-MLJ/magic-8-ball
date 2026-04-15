function loadResponses() {
    let responses = JSON.parse(localStorage.getItem("magic-ball")) || ["Sí", "No"];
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

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.classList.add("delete-btn");
        delBtn.addEventListener("click", () => {
            deleteResponse(index);
        });

        row.appendChild(delBtn);
        responsesDiv.appendChild(row);
    });
}
function addResponses() {
    const input = document.getElementById("response");
    const newResponse = input.value.trim();

    if (newResponse) {
        let responses = JSON.parse(localStorage.getItem("magic-ball")) || ["Sí", "No"];
        responses.push(newResponse); 
        localStorage.setItem("magic-ball", JSON.stringify(responses));
        loadResponses(); 
        input.value = ""; 
    }
}
function deleteResponse(index) {
    let responses = JSON.parse(localStorage.getItem("magic-ball")) || ["Sí", "No"];
    responses.splice(index, 1); 
    localStorage.setItem("magic-ball", JSON.stringify(responses));
    loadResponses(); 
}
document.addEventListener("DOMContentLoaded", loadResponses);