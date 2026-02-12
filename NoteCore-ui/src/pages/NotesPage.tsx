import { useEffect, useState } from "react";
import Header from "../components/Header";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";

import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import {
  getNotesRequest,
  deleteNoteRequest,
  searchNotesRequest
} from "../api/api";

import "../App.css";

type Note = {
  id: number;
  title: string;
  content: string;
};

export default function NotesPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState("");

  async function loadNotes() {
    const data = await getNotesRequest();
    setNotes(data);
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function handleDelete(id: number) {
    if (!confirm("Delete this note?")) return;
    await deleteNoteRequest(id);
    loadNotes();
  }

  async function handleSearch(value: string) {
    setSearch(value);

    if (!value) return loadNotes();

    const results = await searchNotesRequest(value);
    setNotes(results);
  }

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <>
      <Header />

      <div className="notes-container">

        <div className="notes-toolbar">
          <SearchBar
            value={search}
            onChange={handleSearch}
            placeholder="Search notes..."
          />

          <button
            className="auth-btn"
            onClick={() => navigate("/notes/new")}
          >
            + New Note
          </button>

          <button
            className="danger-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

        <div className="notes-grid">
          {notes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={() => navigate(`/notes/${note.id}`)}
              onDelete={() => handleDelete(note.id)}
            />
          ))}
        </div>

      </div>
    </>
  );
}
