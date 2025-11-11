"use client";

import { motion } from "framer-motion";
import { Note } from "@/store/slices/notesSlice";

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (noteId: string) => void;
}

export default function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-xl shadow-md p-4 cursor-pointer border border-gray-200 hover:shadow-lg transition-shadow"
    >
      <div className="flex flex-col h-full">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
          {note.note_title}
        </h3>
        <p className="text-gray-600 mb-4 flex-grow line-clamp-4 whitespace-pre-wrap">
          {note.note_content}
        </p>
        <div className="flex justify-between items-center mt-auto pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            Last modified: {formatDate(note.last_update)}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(note)}
              className="px-3 py-1 bg-[#A6E3A1] text-gray-800 rounded-lg hover:bg-[#95d990] transition text-sm font-medium"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(note.note_id)}
              className="px-3 py-1 bg-[#F5A3A3] text-gray-800 rounded-lg hover:bg-[#f18f8f] transition text-sm font-medium"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
