/* ─── CORE LOGIC ─── */

let count = 142;

function updateMemberDisplay() {
    const memberText = document.querySelector(".member-count"); 
    memberText.innerText = `Members: ${count}`;
}

const joinForm = document.getElementById("join-form");
const nameInput = document.getElementById("name-input");
const msgDisplay = document.getElementById("form-msg");

joinForm.addEventListener("submit", (event) => {
    const name = nameInput.value;

    if (name = "") { 
        msgDisplay.style.color = "red";
        msgDisplay.innerText = "Please enter your name.";
    } else {
        count++;
        updateMemberDisplay();
        
        msgDisplay.style.color = "#00d4aa";
        msgDisplay.innerText = `Welcome to the team, ${name}!`;
        joinForm.reset();
    }
});

updateMemberDisplay();