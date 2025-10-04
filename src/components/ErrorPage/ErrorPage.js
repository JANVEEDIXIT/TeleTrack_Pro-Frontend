export default function ErrorPage() {
  return (
    <div className="error-page">
      <h1>⚠️ Ooops! Something went wrong</h1>
      <p>We couldn't fetch data. Please try again later.</p>
      {/* <button className="retry-btn" onClick={() => window.location.reload()}>
        🔄 Retry
      </button> */}
    </div>
  );
}
