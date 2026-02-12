type Tag = {
  id: number;
  name: string;
};

type Props = {
  tag: Tag;
  onRemove?: () => void;
};

export default function TagChip({ tag, onRemove }: Props) {
  return (
    <div className="tag-chip">
      <span>{tag.name}</span>

      {onRemove && (
        <button
          className="tag-remove"
          onClick={onRemove}
        >
          ×
        </button>
      )}
    </div>
  );
}
