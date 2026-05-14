function FormSection({
  resume,
  setResume,
  jobDescription,
  setJobDescription,
}) {
  return (
    <div className="form-section">
      <textarea
        placeholder="Paste Resume Here"
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />

      <textarea
        placeholder="Paste Job Description Here"
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />
    </div>
  );
}

export default FormSection;