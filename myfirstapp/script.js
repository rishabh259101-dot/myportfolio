let notes = JSON.parse(localStorage.getItem("notes")) || [];

function showNotes() {

  const notesList = document.getElementById("notesList");

  notesList.innerHTML = "";

  notes.forEach((note, index) => {

    const li = document.createElement("li");

    li.innerHTML = `
      <div>
        <div class="note-text">${note.text}</div>
        <small>${note.time}</small>
      </div>

      <div>
        <button onclick="editNote(${index})">Edit</button>
        <button onclick="deleteNote(${index})">X</button>
      </div>
    `;

    notesList.appendChild(li);

  });
}

function addNote() {

  const input = document.getElementById("noteInput");

  const noteText = input.value.trim();

  if (noteText === "") {
    alert("Please write something!");
    return;
  }

  const noteObject = {
    text: noteText,
    time: new Date().toLocaleString()
  };

  notes.push(noteObject);

  localStorage.setItem("notes", JSON.stringify(notes));

  input.value = "";

  showNotes();
}
function deleteNote(index) {

  notes.splice(index, 1);

  localStorage.setItem("notes", JSON.stringify(notes));

  showNotes();
}

function editNote(index) {

  const newNote = prompt(
    "Edit your note:",
    notes[index]
  );

  if (newNote !== null && newNote.trim() !== "") {

    notes[index] = newNote;

    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );

    showNotes();
  }
}

function handleKey(event) {

  if (event.key === "Enter") {
    addNote();
  }
}

showNotes();
function searchNotes() {

  const query = document.getElementById("searchInput").value.toLowerCase();

  const filteredNotes = notes.filter(note =>
    note.toLowerCase().includes(query)
  );

  const notesList = document.getElementById("notesList");
  notesList.innerHTML = "";

  filteredNotes.forEach((note, index) => {

    const li = document.createElement("li");

    li.innerHTML = `
      <span class="note-text">${note}</span>
    `;

    notesList.appendChild(li);

  });
}