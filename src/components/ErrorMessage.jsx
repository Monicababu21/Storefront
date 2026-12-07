export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status-box error-box">
      <h2>Unable to load data</h2>
      <p>{message}</p>
      {onRetry && (
        <button
          type="button"
          className="btn btn-primary"
          style={{ marginTop: "1rem" }}
          onClick={onRetry}
        >
          Try Again
        </button>
      )}
    </div>
  );
}