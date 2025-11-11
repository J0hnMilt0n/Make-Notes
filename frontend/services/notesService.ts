import api from "@/lib/api";
import { Note } from "@/store/slices/notesSlice";

export interface CreateNoteData {
  note_title: string;
  note_content: string;
}

export interface UpdateNoteData {
  note_title?: string;
  note_content?: string;
}

export const notesService = {
  getNotes: async (): Promise<Note[]> => {
    const response = await api.get("/notes");
    return response.data;
  },

  createNote: async (data: CreateNoteData): Promise<Note> => {
    const response = await api.post("/notes", data);
    return response.data;
  },

  updateNote: async (noteId: string, data: UpdateNoteData): Promise<Note> => {
    const response = await api.put(`/notes/${noteId}`, data);
    return response.data;
  },

  deleteNote: async (noteId: string): Promise<void> => {
    await api.delete(`/notes/${noteId}`);
  },
};
