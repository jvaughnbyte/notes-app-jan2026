import { useState, useEffect } from "react";
import './App.css'

export default function App() {
  const [note, setNote] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes])

  const handleNote = (e) => {
    e.preventDefault();
    if (!note.trim()) return;

    if (editingIndex !== null) {
      const updatedNotes = [...notes];
      updatedNotes[editingIndex] = note;
      setNotes(updatedNotes);
      setEditingIndex(null);
    } else {
      setNotes([...notes, note]);
    }

    setNote("");
  };

  const handleDelete = (indexToDelete) => {
    setNotes(notes.filter((_, i) => i !== indexToDelete));
  };

  const handleEdit = (index) => {
    setNote(notes[index]);
    setEditingIndex(index);
  };

  const handleCancel = () => {
    setNote("");
    setEditingIndex(null);
  };

  return (
    <div className="note-box">
      <h1>Quick Notes</h1>

      <form onSubmit={handleNote}>
        <input
          type="text"
          placeholder="Write your note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <button type="submit">
          {editingIndex !== null ? "Update Note" : "Save Note"}
        </button>

        <button type="button" onClick={handleCancel}>
          Cancel
        </button>
      </form>

      <ul>
        {notes.map((n, index) => (
          <li className="note-list" key={index}>
            <span className="note-text">{n}</span>
            <div className="note-actions">
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
