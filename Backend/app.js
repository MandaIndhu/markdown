import React, { useState, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const API = "http://localhost:5000/notes";

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const res = await axios.get(API);
    setNotes(res.data);
  };

  const saveNote = async () => {
    if (!title && !content) return;

    if (selectedId) {
      await axios.put(`${API}/${selectedId}`, { title, content });
    } else {
      await axios.post(API, { title, content });
    }

    setTitle("");
    setContent("");
    setSelectedId(null);
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchNotes();
  };

  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setSelectedId(note.id);
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* LEFT: Notes List */}
      <div style={{ width: "25%", padding: "10px", borderRight: "1px solid #ccc" }}>
        <h3>Notes</h3>
        {notes.map((note) => (
          <div key={note.id} style={{ marginBottom: "10px" }}>
            <h4 onClick={() => editNote(note)} style={{ cursor: "pointer" }}>
              {note.title || "Untitled"}
            </h4>
            <button onClick={() => deleteNote(note.id)}>Delete</button>
          </div>
        ))}
      </div>

      {/* RIGHT: Editor + Preview */}
      <div style={{ width: "75%", display: "flex" }}>
        
        {/* Editor */}
        <div style={{ width: "50%", padding: "10px" }}>
          <input
            style={{ width: "100%", marginBottom: "10px" }}
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            style={{ width: "100%", height: "80%" }}
            placeholder="Write Markdown..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button onClick={saveNote}>Save</button>
        </div>

        {/* Preview */}
        <div style={{ width: "50%", padding: "10px", borderLeft: "1px solid #ccc" }}>
          <h3>Preview</h3>

          <ReactMarkdown
            children={content}
            linkTarget="_blank"   // ✅ FIX: opens links in new tab
          />
        </div>

      </div>
    </div>
  );
}

export default App;