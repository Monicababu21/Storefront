export default function Loader({ text = "Loading..." }) {
  return (
    <div className="status-box">
      <div className="spinner"></div>
      <p>{text}</p>
    </div>
  );
}