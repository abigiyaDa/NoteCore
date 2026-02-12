type Note = {
  id: number;
  title: string;
  content: string;
};

type Props = {
  note: Note;
  onEdit: () => void;
  onDelete: () => void;
};

export default function NoteCard({ note, onEdit, onDelete }: Props) {
  return (
    <div className="note-card" onClick={onEdit}>
      <div className="note-title">{note.title}</div>

      <div className="note-content">
        {note.content.slice(0, 120)}...
      </div>

      <div className="note-actions">
        <button
          className="auth-btn"
          onClick={(e) => {
            e.stopPropagation();
            onEdit();
          }}
        >
          Edit
        </button>

        <button
          className="danger-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
