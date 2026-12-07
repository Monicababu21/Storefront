import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="container">
      <div className="status-box">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you requested does not exist.</p>
        <Link
          to="/"
          className="btn btn-primary"
          style={{ marginTop: "1rem", display: "inline-block" }}
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}