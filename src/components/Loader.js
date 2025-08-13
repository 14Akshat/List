import '../css/Loader.css';

export default function Loader() {
  return (
    <div className="loader-wrap" data-testid="loader">
      <div className="spinner" />
      <p>Loading…</p>
    </div>
  );
}
