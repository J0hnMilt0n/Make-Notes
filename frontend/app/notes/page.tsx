"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Modal from "@/components/Modal";
import NoteCard from "@/components/NoteCard";
import ConfirmDialog from "@/components/ConfirmDialog";
import { RootState } from "@/store/store";
import {
  setNotes,
  addNote,
  updateNote,
  deleteNote,
  setLoading,
  setError,
} from "@/store/slices/notesSlice";
import { setUser } from "@/store/slices/authSlice";
import { notesService } from "@/services/notesService";
import { authService } from "@/services/authService";
import { Note } from "@/store/slices/notesSlice";

export default function NotesPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { notes, loading } = useSelector((state: RootState) => state.notes);
  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState<string | null>(null);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [formData, setFormData] = useState({
    note_title: "",
    note_content: "",
  });

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const userData = await authService.getCurrentUser();
        dispatch(setUser({ user: userData, token }));
        loadNotes();
      } catch (error) {
        router.push("/login");
      }
    };

    if (!isAuthenticated) {
      initAuth();
    } else {
      loadNotes();
    }
  }, []);

  const loadNotes = async () => {
    dispatch(setLoading(true));
    try {
      const fetchedNotes = await notesService.getNotes();
      dispatch(setNotes(fetchedNotes));
    } catch (error: any) {
      dispatch(
        setError(error.response?.data?.detail || "Failed to load notes")
      );
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newNote = await notesService.createNote(formData);
      dispatch(addNote(newNote));
      setIsAddModalOpen(false);
      setFormData({ note_title: "", note_content: "" });
    } catch (error: any) {
      alert(error.response?.data?.detail || "Failed to create note");
    }
  };

  const handleEditNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentNote) return;

    try {
      const updatedNote = await notesService.updateNote(
        currentNote.note_id,
        formData
      );
      dispatch(updateNote(updatedNote));
      setIsEditModalOpen(false);
      setCurrentNote(null);
      setFormData({ note_title: "", note_content: "" });
    } catch (error: any) {
      alert(error.response?.data?.detail || "Failed to update note");
    }
  };

  const handleDeleteNote = (noteId: string) => {
    setNoteToDelete(noteId);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!noteToDelete) return;

    try {
      await notesService.deleteNote(noteToDelete);
      dispatch(deleteNote(noteToDelete));
      setIsDeleteDialogOpen(false);
      setIsEditModalOpen(false);
      setNoteToDelete(null);
      setCurrentNote(null);
    } catch (error: any) {
      alert(error.response?.data?.detail || "Failed to delete note");
    }
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setNoteToDelete(null);
  };

  const openEditModal = (note: Note) => {
    setCurrentNote(note);
    setFormData({
      note_title: note.note_title,
      note_content: note.note_content,
    });
    setIsEditModalOpen(true);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#F9F4E6]">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-semibold text-gray-800 mb-8">
          {getGreeting()}, {user?.user_name}!
        </h2>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading notes...</p>
          </div>
        ) : notes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No notes yet. Click the + button to create your first note!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence>
              {notes.map((note) => (
                <NoteCard
                  key={note.note_id}
                  note={note}
                  onEdit={openEditModal}
                  onDelete={handleDeleteNote}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Floating Add Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsAddModalOpen(true)}
          className="fixed bottom-8 right-8 w-16 h-16 bg-[#A6E3A1] rounded-full shadow-lg flex items-center justify-center text-3xl text-gray-800 hover:bg-[#95d990] transition"
        >
          +
        </motion.button>

        {/* Add Note Modal */}
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => {
            setIsAddModalOpen(false);
            setFormData({ note_title: "", note_content: "" });
          }}
          title="Add Notes"
        >
          <form onSubmit={handleAddNote} className="space-y-4">
            <div>
              <label
                htmlFor="add-title"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Title
              </label>
              <input
                id="add-title"
                type="text"
                required
                value={formData.note_title}
                onChange={(e) =>
                  setFormData({ ...formData, note_title: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A9D6D2] focus:border-transparent outline-none transition"
                placeholder="Note title"
              />
            </div>
            <div>
              <label
                htmlFor="add-content"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Content
              </label>
              <textarea
                id="add-content"
                required
                rows={6}
                value={formData.note_content}
                onChange={(e) =>
                  setFormData({ ...formData, note_content: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A9D6D2] focus:border-transparent outline-none transition resize-none"
                placeholder="Write your note here..."
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-[#A6E3A1] text-gray-800 py-2 rounded-lg hover:bg-[#95d990] transition font-semibold"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAddModalOpen(false);
                  setFormData({ note_title: "", note_content: "" });
                }}
                className="flex-1 bg-[#F5A3A3] text-gray-800 py-2 rounded-lg hover:bg-[#f18f8f] transition font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        </Modal>

        {/* Edit Note Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setCurrentNote(null);
            setFormData({ note_title: "", note_content: "" });
          }}
          title="Edit Note"
        >
          <form onSubmit={handleEditNote} className="space-y-4">
            <div>
              <label
                htmlFor="edit-title"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Title
              </label>
              <input
                id="edit-title"
                type="text"
                required
                value={formData.note_title}
                onChange={(e) =>
                  setFormData({ ...formData, note_title: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A9D6D2] focus:border-transparent outline-none transition"
                placeholder="Note title"
              />
            </div>
            <div>
              <label
                htmlFor="edit-content"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Content
              </label>
              <textarea
                id="edit-content"
                required
                rows={6}
                value={formData.note_content}
                onChange={(e) =>
                  setFormData({ ...formData, note_content: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A9D6D2] focus:border-transparent outline-none transition resize-none"
                placeholder="Write your note here..."
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-[#A6E3A1] text-gray-800 py-2 rounded-lg hover:bg-[#95d990] transition font-semibold"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() =>
                  currentNote && handleDeleteNote(currentNote.note_id)
                }
                className="flex-1 bg-[#F5A3A3] text-gray-800 py-2 rounded-lg hover:bg-[#f18f8f] transition font-semibold"
              >
                Delete
              </button>
            </div>
          </form>
        </Modal>

        {/* Delete Confirmation Dialog */}
        <ConfirmDialog
          isOpen={isDeleteDialogOpen}
          title="Delete Note"
          message="Are you sure you want to delete this note? This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      </main>
    </div>
  );
}
