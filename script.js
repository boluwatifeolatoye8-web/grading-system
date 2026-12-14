function secondary() {
    const value = document.getElementById("secondaryInput").value;
    const displayArea = document.getElementById("secondaryDisplay");

    if (value === "") {
        displayArea.innerHTML = "<p>Please enter a score.</p>";
        return;
    }

    const input =Number(value);
    if ( value.trim() === "" || Number.isNaN(input) ||input < 0 || input > 100 ) {
        displayArea.innerHTML = "<p>Invalid score. Enter 0 to 100.</p>";
    } else if (input >= 70) {
        displayArea.innerHTML = "<p>Excellent 😍</p>";
    } else if (input >= 60) {
        displayArea.innerHTML = "<p>Very good 😊</p>";
    } else if (input >= 50) {
        displayArea.innerHTML = "<p>Good 🤗</p>";
    } else if (input >= 40) {
        displayArea.innerHTML = "<p>Fair 😔</p>";
    } else {
        displayArea.innerHTML = "<p>Poor 🥹</p>";
    }
}

function polytechnic() {
    const value = document.getElementById("polytechnicInput").value;
    const displayArea = document.getElementById("polytechnicDisplay");

    if (value === "") {
        displayArea.innerHTML = "<p>Please enter your CGPA.</p>";
        return;
    }

    const input = Number(value);
    if ( value.trim() === "" ||  Number.isNaN(input)||input < 0 || input > 4) {
        displayArea.innerHTML = "<p>Invalid CGPA. Enter 0.00 to 4.00.</p>";
    } else if (input >= 3.5) {
        displayArea.innerHTML = "<p>Distinction 😍</p>";
    } else if (input >= 3) {
        displayArea.innerHTML = "<p>Upper Credit 😊</p>";
    } else if (input >= 2.5) {
        displayArea.innerHTML = "<p>Lower Credit 😔</p>";
    } else if (input >= 2) {
        displayArea.innerHTML = "<p>Pass 🥹</p>";
    } else {
        displayArea.innerHTML = "<p>Fail / Probation 😠</p>";
    }
}

function University() {
    const value = document.getElementById("universityInput").value;
    const displayArea = document.getElementById("universityDisplay");

    if (value === "") {
        displayArea.innerHTML = "<p>Please enter your CGPA.</p>";
        return;
    }

    // const input =Number(value);
    const input = Number(value);

if (value.trim() === "" || Number.isNaN(input) || input < 0 || input > 5) {
    displayArea.innerHTML = "<p>Invalid CGPA. Enter 0.00 to 5.00.</p>";
} else if (input >= 4.5) {
    // ... rest of your conditions

    // if ( value.trim() === "" ||  Number.isNaN(input)||input < 0 || input > 5  ) {
    //     displayArea.innerHTML = "<p>Invalid CGPA. Enter 0.00 to 5.00.</p>";
    // } else if (input >= 4.5) {
        displayArea.innerHTML = "<p>First Class 😍</p>";
    } else if (input >= 3.5) {
        displayArea.innerHTML = "<p>Second Class Upper 😊</p>";
    } else if (input >= 2.4) {
        displayArea.innerHTML = "<p>Second Class Lower 🤗</p>";
    } else if (input >= 1.5) {
        displayArea.innerHTML = "<p>Third Class 😔</p>";
    } else if (input >= 1) {
        displayArea.innerHTML = "<p>Pass 🥹</p>";
    } else {
        displayArea.innerHTML = "<p>Fail 😭</p>";
    }
}

 