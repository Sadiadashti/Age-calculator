
let birthDate = document.getElementById("birthday");
let calculateBtn = document.getElementById("calculate");
let result = document.getElementById("age");

calculateBtn.addEventListener("click", () => {

    if (birthDate.value === "") {
        result.innerHTML = "⚠ Please select your birth date.";
        result.style.color = "#ff4d4d";
        return;
    }

    let date = new Date(birthDate.value);
    let today = new Date();

    if (date > today) {
        result.innerHTML = "⚠ Birth date cannot be in the future.";
        result.style.color = "#ff4d4d";
        return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
        months--;
        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );
        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.style.color = "#d4af37";

    result.innerHTML = `
        <strong>Your Age</strong><br><br>
        ${years} Years<br>
        ${months} Months<br>
        ${days} Days
    `;
});