import { useState } from "react";
import ResumeForm from "./ResumeForm";
import ResumePreview from "./ResumePreview";

export default function ResumeBuilder() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    linkedin: "",
    github: "",
    summary: "",
    skills: "",

    education: [
      {
        college: "",
        degree: "",
        year: ""
      }
    ],

    experience: [
      {
        company: "",
        role: "",
        description: ""
      }
    ],

    projects: [
      {
        name: "",
        description: ""
      }
    ]
  });

  const addItem = (section, template) => {
    setFormData((prev) => ({
      ...prev,
      [section]: [...prev[section], template]
    }));
  };

  const removeItem = (section, index) => {
    setFormData((prev) => {
      if (prev[section].length === 1) return prev;

      return {
        ...prev,
        [section]: prev[section].filter((_, i) => i !== index)
      };
    });
  };
  const downloadPDF = async () => {
  const html2pdf = (await import("html2pdf.js")).default;

  const element = document.getElementById("preview");

  html2pdf(element, {
    margin: 10,
    filename: "resume.pdf",
    html2canvas: {
      scale: 2,
    },
    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait",
    },
  });
};

  return (
    <div className="builder-container">
      <ResumeForm
        formData={formData}
        setFormData={setFormData}
        addItem={addItem}
        removeItem={removeItem}
      />

      <div>
  <button
    className="download-btn"
    onClick={downloadPDF}
  >
    Download PDF
  </button>

  <ResumePreview data={formData} />
</div>
    </div>
  );
}