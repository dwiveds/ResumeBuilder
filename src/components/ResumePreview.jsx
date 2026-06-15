export default function ResumePreview({ data }) {
  return (
    <div id="preview" className="preview">
      <h2>{data.fullName || "Your Name"}</h2>

      <p>{data.email}</p>
      <p>{data.phone}</p>

      {data.linkedin && (
        <p>
          <strong>LinkedIn:</strong> {data.linkedin}
        </p>
      )}

      {data.github && (
        <p>
          <strong>GitHub:</strong> {data.github}
        </p>
      )}

      <hr />

      <h3>Professional Summary</h3>
      <p>{data.summary}</p>

      <hr />

      <h3>Skills</h3>
      <p>{data.skills}</p>

      <hr />

      <h3>Education</h3>

      {data.education.map((edu, index) => (
        <div key={index}>
          <p>
            <strong>{edu.degree}</strong>
          </p>

          <p>{edu.college}</p>

          <p>{edu.year}</p>

          <br />
        </div>
      ))}

      <hr />

      <h3>Experience</h3>

      {data.experience.map((exp, index) => (
        <div key={index}>
          <p>
            <strong>{exp.role}</strong>
          </p>

          <p>{exp.company}</p>

          <p>{exp.description}</p>

          <br />
        </div>
      ))}

      <hr />

      <h3>Projects</h3>

      {data.projects.map((project, index) => (
        <div key={index}>
          <p>
            <strong>{project.name}</strong>
          </p>

          <p>{project.description}</p>

          <br />
        </div>
      ))}
    </div>
  );
}