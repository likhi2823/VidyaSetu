
function playLesson() {
    let text = "Sound is produced by vibrating objects. Sound travels through air, water and solids.";

    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}

function readLesson() {
    document.getElementById("lesson").classList.remove("hidden");
    document.getElementById("lesson").scrollIntoView();
}

function checkAnswer(answer) {
    let result = document.getElementById("result");

    if (answer === "Vibration") {
        result.innerHTML = "Correct Answer! Well Done!";
        result.style.color = "green";
    } else {
        result.innerHTML = "Try Again!";
        result.style.color = "red";
    }
}

function shareKnowledge() {
    let name = document.getElementById("student").value;
    let message = document.getElementById("message").value;

    if (name.trim() === "" || message.trim() === "") {
        alert("Please enter your name and message.");
        return;
    }

    let post = document.createElement("div");
    post.className = "card";

    let heading = document.createElement("h3");
    heading.textContent = name;

    let content = document.createElement("p");
    content.textContent = message;

    post.appendChild(heading);
    post.appendChild(content);

    document.getElementById("posts").appendChild(post);

    document.getElementById("student").value = "";
    document.getElementById("message").value = "";
}

function searchBooks() {
    let search = document.getElementById("search").value.toLowerCase();

    let books = document.querySelectorAll(".book");

    books.forEach(book => {
        book.style.display =
            book.innerText.toLowerCase().includes(search)
            ? "block" : "none";
    });
}
