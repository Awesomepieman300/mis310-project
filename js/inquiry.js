const sessionsInput = document.getElementById("sessions");
const sessionsMessage = document.getElementById("sessions-message");

function updateSessionsMessage() {
    const count = Number(sessionsInput.value);
    const isValid = sessionsInput.value !== "" && Number.isInteger(count);

    if (isValid && count === 1) {
        sessionsMessage.textContent = "1 session a week is better than none, but it may not be enough to make steady progress toward most fitness goals.";
    } else if (isValid && count === 2) {
        sessionsMessage.textContent = "2 sessions a week is a great starting point for beginners.";
    } else if (isValid && (count === 3 || count === 4)) {
        sessionsMessage.textContent = count + " sessions a week is a solid, balanced schedule.";
    } else if (isValid && count === 5) {
        sessionsMessage.textContent = "5 sessions a week is an advanced schedule that still leaves room for two rest days.";
    } else if (isValid && count === 6) {
        sessionsMessage.textContent = "6 sessions a week is a very demanding schedule — prioritize sleep, nutrition, and recovery.";
    } else if (isValid && count === 7) {
        sessionsMessage.textContent = "Training every day? Remember that rest days are when your muscles grow!";
    } else if (sessionsInput.value === "") {
        sessionsMessage.textContent = "";
    } else {
        sessionsMessage.textContent = "That isn't a valid number of days. Please enter a whole number from 1 to 7.";
    }
}

sessionsInput.addEventListener("input", updateSessionsMessage);
updateSessionsMessage();
