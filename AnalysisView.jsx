import React from 'react';

export default function AnalysisView({ data }) {
  if (!data) return null;

  return (
    <div className="analysis">
      <h2>Analysis Result</h2>
      <section>
        <h3>Personal Details</h3>
        <p><b>Name:</b> {data.personalDetails?.name}</p>
        <p><b>Email:</b> {data.personalDetails?.email}</p>
        <p><b>Phone:</b> {data.personalDetails?.phone}</p>
      </section>
      <section>
        <h3>Skills</h3>
        <p><b>Technical:</b> {data.skills?.technical?.join(', ')}</p>
        <p><b>Soft:</b> {data.skills?.soft?.join(', ')}</p>
      </section>
      <section>
        <h3>Improvement Areas</h3>
        <ul>{data.improvementAreas?.map((i, idx) => <li key={idx}>{i}</li>)}</ul>
      </section>
      <section>
        <h3>Upskill Suggestions</h3>
        <ul>{data.upskillSuggestions?.map((i, idx) => <li key={idx}>{i}</li>)}</ul>
      </section>
    </div>
  );
}

