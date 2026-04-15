function toggleMode() {
    document.body.classList.toggle("dark");
}

const createBtn = document.querySelector(".edit-button");
const noteContainer = document.querySelector(".note-container");
let notes = JSON.parse(localStorage.getItem("notes")) || [];

createBtn.addEventListener("click", () => {
    noteContainer.classList.add("show");
    // create wrapper
    const note = document.createElement("div");
    note.classList.add("note");

    // create textarea
    const textarea = document.createElement("textarea");
    textarea.classList.add("input-box");
    textarea.placeholder = "Write your note...";

    // create delete button
    const del = document.createElement("img");
    del.src = "delete.png";
    del.classList.add("delete-btn");

    // delete logic
    del.addEventListener("click", () => {
        note.remove();
    });

    // append elements
    note.appendChild(textarea);
    note.appendChild(del);

    noteContainer.appendChild(note);

    if (document.querySelectorAll(".note").length >= 10) return;
});

function renderNotes() {
    noteContainer.innerHTML = "";

    notes.forEach((text, index) => {

        const note = document.createElement("div");
        note.classList.add("note");

        const textarea = document.createElement("textarea");
        textarea.classList.add("input-box");
        textarea.value = text;

        // auto save on typing
        textarea.addEventListener("input", () => {
            notes[index] = textarea.value;
            localStorage.setItem("notes", JSON.stringify(notes));
        });

        const del = document.createElement("img");
        del.src = "delete.png";
        del.classList.add("delete-btn");

        del.addEventListener("click", () => {
            notes.splice(index, 1);
            localStorage.setItem("notes", JSON.stringify(notes));
            renderNotes();
        });

        note.appendChild(textarea);
        note.appendChild(del);
        noteContainer.appendChild(note);
    });
}
