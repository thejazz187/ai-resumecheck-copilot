function ResultCard({ result }) {
  return (
    <div className="result-card">
      <h2>AI Response</h2>
      <pre>{result}</pre>
    </div>
  );
}

export default ResultCard;