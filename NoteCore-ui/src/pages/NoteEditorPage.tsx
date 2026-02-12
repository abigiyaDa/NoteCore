import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import TagChip from "../components/TagChip";

import {
  getNoteByIdRequest,
  createNoteRequest,
  updateNoteRequest,
  deleteNoteRequest,
  getAllTagsRequest,
  getTagsForNoteRequest,
  addTagToNoteRequest,
  removeTagFromNoteRequest,
  createTagRequest
} from "../api/api";

type Tag = {
  id: number;
  name: string;
};

export default function NoteEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isNew = id === "new";

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [tags, setTags] = useState<Tag[]>([]);
  const [allTags, setAllTags] = useState<Tag[]>([]);

  const [newTagName, setNewTagName] = useState("");

  useEffect(() => {
    loadTags();

    if (!isNew && id) {
      loadNote();
      loadNoteTags();
    }
  }, [id]);

  async function loadNote() {
    const note = await getNoteByIdRequest(id!);
    setTitle(note.title);
    setContent(note.content);
  }

  async function loadTags() {
    const tags = await getAllTagsRequest();
    setAllTags(tags);
  }

  async function loadNoteTags() {
    const noteTags = await getTagsForNoteRequest(id!);
    setTags(noteTags);
  }

  async function handleSave() {
    if (isNew) {
      await createNoteRequest(title, content);
    } else {
      await updateNoteRequest(id!, title, content);
    }

    navigate("/notes");
  }

  async function handleDelete() {
    if (!id) return;
    if (!confirm("Delete this note?")) return;

    await deleteNoteRequest(Number(id));
    navigate("/notes");
  }

  // Create new tag
  async function handleCreateTag() {
    if (!newTagName.trim()) return;

    const tag = await createTagRequest(newTagName);
    setNewTagName("");

    setAllTags(prev => [...prev, tag]);

    // Auto add if editing note
    if (!isNew && id) {
    // existing note → attach tag to note
    await addTagToNoteRequest(id, tag.id);
    await loadNoteTags();
  } else {
    // new note → just add tag to the UI
    setTags(prev => [...prev, tag]);
  }
  }

  // Add existing tag
  function handleAddExistingTag(tagId: number) {
  const tag = allTags.find(t => t.id === tagId);
  if (!tag) return;

  if (isNew) {
    // new note → just add to UI
    setTags(prev => [...prev, tag]);
  } else if (id) {
    // existing note → API call
    addTagToNoteRequest(id, tagId).then(loadNoteTags);
  }
}


  async function handleRemoveTag(tagId: number) {
    if (!id) return;

    await removeTagFromNoteRequest(id, tagId);
    loadNoteTags();
  }

  return (
    <>
      <Header />

      <div className="editor-vertical">

        {/* TITLE */}
        <label className="editor-label">Title</label>
        <textarea
          className="editor-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title..."
        />

        {/* CONTENT */}
        <label className="editor-label">Content</label>
        <textarea
          className="editor-textarea"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note..."
        />

        {/* TAGS */}
        <label className="editor-label">Tags</label>

        {/* CREATE TAG */}
        <div className="tag-create-row">
          <textarea
            className="editor-input"
            placeholder="Create new tag..."
            value={newTagName}
            onChange={(e) => setNewTagName(e.target.value)}
          />

          <button className="auth-btn" onClick={handleCreateTag}>
            Add Tag
          </button>
        </div>

        {/* USED TAGS */}
        <div className="tag-section">
          <div className="tag-section-title">Used Tags</div>
          <div className="tag-list">
            {tags.map(tag => (
              <TagChip
                key={tag.id}
                tag={tag}
                onRemove={() => handleRemoveTag(tag.id)}
              />
            ))}
          </div>
        </div>

        {/* ALL TAGS */}
        <div className="tag-section">
          <div className="tag-section-title">Available Tags</div>

          <div className="tag-add-grid">
            {allTags
              .filter(tag => !tags.some(t => t.id === tag.id)) // <-- filter out already used tags
              .map(tag => (
                <div key={tag.id} className="tag-add-item">
                  <span>{tag.name}</span>

                  <button
                    className="tag-add-btn"
                    onClick={() => handleAddExistingTag(tag.id)}
                  >
                    +
                  </button>
                </div>
              ))}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="editor-actions">
          <button className="auth-btn" onClick={handleSave}>
            Save
          </button>

          {!isNew && (
            <button className="danger-btn" onClick={handleDelete}>
              Delete
            </button>
          )}
        </div>

      </div>
    </>
  );
}
