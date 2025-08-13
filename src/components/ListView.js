import { useMemo } from 'react';
import ListColumn from './ListColumn';
import '../css/App.css';

export default function ListsView({
  lists,
  selectedIds,
  onToggleSelect,
  onCreateNew,
  errorText
}) {
  const sorted = useMemo(
    () => [...lists].sort((a, b) => a.list_number - b.list_number),
    [lists]
  );

  return (
    <div className="page">
      <header className="page-header">
        <h1>All Lists</h1>
        <button className="btn primary" onClick={onCreateNew}>
          Create a new list
        </button>
      </header>

      {errorText && <p className="error">{errorText}</p>}

      <div className="grid">
        {sorted.map(list => (
          <ListColumn
            key={list.id}
            title={`List ${list.list_number}`}
            items={list.items}
            description={list.description}
            selectable
            checked={selectedIds.has(list.id)}
            onToggleCheck={() => onToggleSelect(list.id)}
          />
        ))}
      </div>
    </div>
  );
}
