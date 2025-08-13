import '../css/Failure.css';

export default function FailureView({ onRetry }) {
  return (
    <div className="failure-wrap">
      <img
        className="failure-img"
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
        alt="failure view"
      />
      <h2>Oops! Something went wrong</h2>
      <p>We couldn’t fetch the lists. Please try again.</p>
      <button className="btn primary" onClick={onRetry}>Try Again</button>
    </div>
  );
}
