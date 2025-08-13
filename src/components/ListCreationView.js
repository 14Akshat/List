import ListColumn from './ListColumn';
import '../css/App.css';

export default function ListCreationView({
  left,
  mid,
  right,
  onMoveLeftFromMid,
  onMoveRightFromMid,
  onMoveFromLeftToMid,
  onMoveFromRightToMid,
  onCancel,
  onUpdate
}) {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Create a new list</h1>
        <div className="actions">
          <button className="btn ghost" onClick={onCancel}>Cancel</button>
          <button className="btn primary" onClick={onUpdate}>Update</button>
        </div>
      </header>

      <div className="grid three">
        <ListColumn
          title={`List ${left.list_number}`}
          items={left.items}
          description={left.description}
          side="left"
          showArrows
          onMoveRight={onMoveFromLeftToMid}
        />
        <ListColumn
          title={`New List`}
          items={mid.items}
          description={mid.description}
          side="mid"
          showArrows
          onMoveLeft={onMoveLeftFromMid}
          onMoveRight={onMoveRightFromMid}
        />
        <ListColumn
          title={`List ${right.list_number}`}
          items={right.items}
          description={right.description}
          side="right"
          showArrows
          onMoveLeft={onMoveFromRightToMid}
        />
      </div>
    </div>
  );
}
