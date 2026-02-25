function showPassword() {
    document.getElementById("intro").classList.add("hidden");
    document.getElementById("passwordScreen").classList.remove("hidden");
}

function checkPassword() {
    const password = document.getElementById("passwordInput").value;

    if (password.toLowerCase() === "chikki") { // change this!
        document.getElementById("passwordScreen").classList.add("hidden");
        document.getElementById("mainContent").classList.remove("hidden");
        document.getElementById("music").play();
    } else {
        alert("Wrong nickname 😜 Try again!");
    }
}

function showLetter() {
    document.getElementById("letter").classList.remove("hidden");
}

function closeLetter() {
    document.getElementById("letter").classList.add("hidden");
}