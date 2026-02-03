import Note from "./inputs/Note";

const NoteList = ({ notes, deleteNote }) => {
  return (
    <div className="space-y-4 text-left">
      {notes.map((note) => (
        <Note
            key={note.id}
            note={note}
            deleteNote={deleteNote}
        />
      ))}
    </div>
  );
};

export default NoteList;
