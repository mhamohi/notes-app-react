import NoteForm from "./components/noteForm";
import NoteList from "./components/noteList";
import { useState } from "react";

const App = () => {
  const [notes, setNotes] = useState([]);

  const doDeleteNote = (id) => {
    const confirmDelete = window.confirm("are you sure for delete??");
    if (confirmDelete) {
      setNotes(notes.filter((note) => note.id !== id));
    }
  };
  return (
    <div className="text-center max-w-lg mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">notes app</h2>
      <NoteForm notes={notes} setNotes={setNotes} />
      <NoteList notes={notes} deleteNote={doDeleteNote} />
    </div>
  );
};

export default App;
