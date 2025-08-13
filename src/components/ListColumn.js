import '../css/List.css';

export default function ListColumn({
  title,
  items,
  selectable = false,
  checked = false,
  onToggleCheck,
  side,
  onMoveLeft,
  onMoveRight,
  showArrows = false
}) {
  return (
    <div className={`list-col ${checked ? 'checked' : ''}`} data-side={side}>
      <div className="list-col-header">
        <h3>{title}</h3>
        {selectable && (
          <label className="checkbox">
            <input
              type="checkbox"
              checked={checked}
              onChange={onToggleCheck}
            />
            <span>Select</span>
          </label>
        )}
      </div>

      <ul className="list-items">
        {items.length === 0 && <li className="empty">No items</li>}
        {items.map(item => (
          <li key={item.id} className="list-item">
            {showArrows && (
              <button
                className="icon-btn"
                aria-label="move left"
                onClick={() => onMoveLeft?.(item.id)}
                disabled={!onMoveLeft}
                title="Move left"
              >
                ←
              </button>
            )}

            <span className="item-name">{item.name}</span>

            {showArrows && (
              <button
                className="icon-btn"
                aria-label="move right"
                onClick={() => onMoveRight?.(item.id)}
                disabled={!onMoveRight}
                title="Move right"
              >
                →
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
