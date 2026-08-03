const birthday = document.getElementById("birthday");
const calculate = document.getElementById("calculate");
const result = document.getElementById("result");

calculate.addEventListener("click", () => {

    if (birthday.value === "") {
        result.innerHTML = "⚠ Please select your birth date!";
        result.style.color = "red";
        return;
    }

    const birthDate = new Date(birthday.value);
    const today = new Date();

    if (birthDate > today) {
        result.innerHTML = "⚠ Birth date cannot be in the future!";
        result.style.color = "red";
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.style.color = "#d4af37";

    result.innerHTML = `
        <strong>Your Age is</strong><br><br>
        ${years} Years,
        ${months} Months,
        ${days} Days
    `;
});
