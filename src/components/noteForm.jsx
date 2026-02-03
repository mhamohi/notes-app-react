import { useState } from "react";
import TextInput from "./inputs/textInput";
import SelectInput from "./inputs/SelectInput";
import TextArea from "./inputs/TextArea";

const NoteForm = ({ notes, setNotes }) => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [formData, setFromData] = useState({
    title: "",
    priority: "Medium",
    category: "Work",
    description: "",
  });
  const handleChange = (e) => {
    console.log(e.target.name, e.target.value);
    setFromData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmite = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;
    const newNote = { id: Date.now(), ...formData };
    setNotes([newNote, ...notes]);
    setFromData({
      title: "",
      priority: "Medium",
      category: "Work",
      description: "",
    });
  };
  return (
    <>
      <button
        onClick={() => setIsFormVisible(!isFormVisible)}
        className="w-full bg-gray-100 border border-gray-300 text-purple-800 py-2 rounded-lg cursor-pointer 
      hover:bg-purple-200 hover: border-purple-300 transition mb-4"
      >
        {isFormVisible ? "Hide Form" : "Add New Note"}
      </button>
      {isFormVisible && (
        <form onSubmit={handleSubmite} className="mb-4">
          <TextInput
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <SelectInput
            label="Priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            options={[
              { value: "High", label: "High" },
              { value: "Medium", label: "Medium" },
              { value: "Low", label: "Low" },
            ]}
          />
          <SelectInput
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            Personal
            options={[
              { value: "Work", label: "Work" },
              { value: "Personal", label: "Personal" },
              { value: "Ideas", label: "Ideas" },
            ]}
          />
          <TextArea
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button className="w-full bg-purple-500 text-black py-2 rounded-lg cursor-pointer hover : bg-purpul">
            add note
          </button>
        </form>
      )}
    </>
  );
};

export default NoteForm;
