import { useState, useEffect } from "react";
import { useUI } from "../context/UIContext";
import Input from "../components/Input";
import Button from "../components/Button";
import Modal from "../components/Modal";

// Placeholder notes
const dummyNotes = Array.from({ length: 10 }).map((_, i) => ({
   id: i + 1,
   content: `This is note ${i + 1} for Customer ${i + 1}`,
   createdBy: `User ${(i % 3) + 1}`,
   timestamp: new Date().toLocaleString(),
}));

export default function Notes() {
   const { loading, setLoading, openModal, closeModal } = useUI();
   const [notes, setNotes] = useState([]);
   const [modalType, setModalType] = useState(null);
   const [selectedNote, setSelectedNote] = useState(null);

   useEffect(() => {
      setLoading(true);
      setTimeout(() => {
         setNotes(dummyNotes);
         setLoading(false);
      }, 500);
   }, [setLoading]);

   const openAddModal = () => {
      setModalType("add");
      setSelectedNote(null);
      openModal();
   };

   const openEditModal = (note) => {
      setModalType("edit");
      setSelectedNote(note);
      openModal();
   };

   const deleteNote = (note) => {
      if (window.confirm(`Delete note "${note.content}"?`)) {
         setNotes((prev) => prev.filter((n) => n.id !== note.id));
      }
   };

   return (
      <div>
         <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Notes</h1>
            <Button onClick={openAddModal}>Add Note</Button>
         </div>

         {notes.length === 0 ? (
            <p className="text-center p-4 text-gray-500">No notes found.</p>
         ) : (
            <div className="space-y-4">
               {notes.map((note) => (
                  <Note
                     key={note.id}
                     note={note}
                     onEdit={() => openEditModal(note)}
                     onDelete={() => deleteNote(note)}
                  />
               ))}
            </div>
         )}

         {/* Modal */}
         <Modal title={modalType === "add" ? "Add Note" : "Edit Note"}>
            <NoteForm
               note={selectedNote}
               onSave={(noteData) => {
                  if (modalType === "add") {
                     setNotes((prev) => [
                        ...prev,
                        { id: Date.now(), ...noteData },
                     ]);
                  } else {
                     setNotes((prev) =>
                        prev.map((n) =>
                           n.id === selectedNote.id ? { ...n, ...noteData } : n,
                        ),
                     );
                  }
                  closeModal();
               }}
               closeModal={closeModal}
            />
         </Modal>
      </div>
   );
}

// ---------------- Note Component ----------------

function Note({ note, onEdit, onDelete }) {
   return (
      <div className="bg-white p-4 rounded shadow flex justify-between items-start">
         <div>
            <p className="text-gray-800">{note.content}</p>
            <p className="text-gray-500 text-sm mt-1">
               By {note.createdBy} | {note.timestamp}
            </p>
         </div>
         <div className="flex space-x-2">
            <Button onClick={onEdit} className="bg-blue-500 hover:bg-blue-600">
               Edit
            </Button>
            <Button onClick={onDelete} className="bg-red-500 hover:bg-red-600">
               Delete
            </Button>
         </div>
      </div>
   );
}

// ---------------- Note Form ----------------

function NoteForm({ note, onSave, closeModal }) {
   const [content, setContent] = useState(note?.content || "");
   const [createdBy, setCreatedBy] = useState(note?.createdBy || "User 1");

   const handleSubmit = (e) => {
      e.preventDefault();
      if (!content) return alert("Content is required");
      onSave({ content, createdBy, timestamp: new Date().toLocaleString() });
   };

   return (
      <form onSubmit={handleSubmit} className="space-y-4">
         <Input
            label="Note Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter note content"
         />
         <Input
            label="Created By"
            value={createdBy}
            onChange={(e) => setCreatedBy(e.target.value)}
            placeholder="Enter user name"
         />
         <div className="flex justify-end space-x-2">
            <Button
               type="button"
               onClick={closeModal}
               className="bg-gray-300 text-gray-800 hover:bg-gray-400"
            >
               Cancel
            </Button>
            <Button type="submit">{note ? "Save" : "Add"}</Button>
         </div>
      </form>
   );
}
