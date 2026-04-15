function toggleMode() {
    document.body.classList.toggle("dark");
}

const createBtn = document.querySelector(".edit-button");
const noteContainer = document.querySelector(".note-container");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function renderNotes() {
    noteContainer.innerHTML = "";

    notes.forEach((text, index) => {

        const note = document.createElement("div");
        note.classList.add("note");

        const textarea = document.createElement("textarea");
        textarea.classList.add("input-box");
        textarea.placeholder = "Write your note...";
        textarea.value = text;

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

createBtn.addEventListener("click", () => {
    if (notes.length >= 10) return;

    notes.push(""); 
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
});

renderNotes();