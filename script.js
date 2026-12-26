const STORAGE_KEY = "notes-app-items";
const form = document.getElementById("note-form");
const input = document.getElementById("note-input");
const list = document.getElementById("notes-list");
const offlineBanner = document.getElementById("offline-banner");

function loadNotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function renderNotes() {
  const notes = loadNotes();
  list.innerHTML = "";
  for (const text of notes) {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const notes = loadNotes();
  notes.unshift(text); // newest note first
  saveNotes(notes);
  renderNotes();
  input.value = "";
});

function updateOnlineStatus() {
  offlineBanner.hidden = navigator.onLine;
}

window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}

updateOnlineStatus();
renderNotes();