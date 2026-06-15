import React from "react";

export default function ResumeForm({
  formData,
  setFormData,
  addItem,
  removeItem
}) {

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleArrayChange = (
    section,
    index,
    field,
    value
  ) => {
    const updated = [...formData[section]];
    updated[index][field] = value;

    setFormData({
      ...formData,
      [section]: updated
    });
  };

  return (
    <div className="resume-form">

      <h2>Personal Information</h2>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
      />

      <input
        type="text"
        name="linkedin"
        placeholder="LinkedIn URL"
        value={formData.linkedin}
        onChange={handleChange}
      />

      <input
        type="text"
        name="github"
        placeholder="GitHub URL"
        value={formData.github}
        onChange={handleChange}
      />

      <textarea
        name="summary"
        placeholder="Professional Summary"
        value={formData.summary}
        onChange={handleChange}
      />

      <textarea
        name="skills"
        placeholder="Skills"
        value={formData.skills}
        onChange={handleChange}
      />

      <hr />

      <h2>Education</h2>

      {formData.education.map((edu, index) => (
        <div className="section-card" key={index}>

          <input
            type="text"
            placeholder="College"
            value={edu.college}
            onChange={(e) =>
              handleArrayChange(
                "education",
                index,
                "college",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Degree"
            value={edu.degree}
            onChange={(e) =>
              handleArrayChange(
                "education",
                index,
                "degree",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Year"
            value={edu.year}
            onChange={(e) =>
              handleArrayChange(
                "education",
                index,
                "year",
                e.target.value
              )
            }
          />

          <div className="btn-row">
            <button
              type="button"
              onClick={() =>
                addItem("education", {
                  college: "",
                  degree: "",
                  year: ""
                })
              }
            >
              +
            </button>

            <button
              type="button"
              onClick={() =>
                removeItem("education", index)
              }
            >
              -
            </button>
          </div>
        </div>
      ))}

      <hr />

      <h2>Experience</h2>

      {formData.experience.map((exp, index) => (
        <div className="section-card" key={index}>

          <input
            type="text"
            placeholder="Company"
            value={exp.company}
            onChange={(e) =>
              handleArrayChange(
                "experience",
                index,
                "company",
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Role"
            value={exp.role}
            onChange={(e) =>
              handleArrayChange(
                "experience",
                index,
                "role",
                e.target.value
              )
            }
          />

          <textarea
            placeholder="Description"
            value={exp.description}
            onChange={(e) =>
              handleArrayChange(
                "experience",
                index,
                "description",
                e.target.value
              )
            }
          />

          <div className="btn-row">
            <button
              type="button"
              onClick={() =>
                addItem("experience", {
                  company: "",
                  role: "",
                  description: ""
                })
              }
            >
              +
            </button>

            <button
              type="button"
              onClick={() =>
                removeItem("experience", index)
              }
            >
              -
            </button>
          </div>
        </div>
      ))}

      <hr />

      <h2>Projects</h2>

      {formData.projects.map((project, index) => (
        <div className="section-card" key={index}>

          <input
            type="text"
            placeholder="Project Name"
            value={project.name}
            onChange={(e) =>
              handleArrayChange(
                "projects",
                index,
                "name",
                e.target.value
              )
            }
          />

          <textarea
            placeholder="Project Description"
            value={project.description}
            onChange={(e) =>
              handleArrayChange(
                "projects",
                index,
                "description",
                e.target.value
              )
            }
          />

          <div className="btn-row">
            <button
              type="button"
              onClick={() =>
                addItem("projects", {
                  name: "",
                  description: ""
                })
              }
            >
              +
            </button>

            <button
              type="button"
              onClick={() =>
                removeItem("projects", index)
              }
            >
              -
            </button>
          </div>
        </div>
      ))}

    </div>
  );
}