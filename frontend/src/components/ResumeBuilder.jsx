import React, { useRef, useState } from "react";
import Navbar from "./shared/Navbar";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const ResumeBuilder = () => {
  const resumeRef = useRef();
  const [template, setTemplate] = useState("template1");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    summary: "",
    skills: "",
    education: "",
    experience: "",
    internships: "",
    projects: "",
    certifications: "",
    extracurricular: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const downloadPDF = async () => {
    const element = resumeRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const data = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(data, "PNG", 0, 0, imgWidth, imgHeight);
    pdf.save("resume.pdf");
  };

  return (
    <>
      <Navbar />

      {/* MAIN CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* FORM */}
        <div className="space-y-3 overflow-y-auto max-h-[80vh] lg:max-h-[90vh] pr-2">
          <h2 className="text-xl md:text-2xl font-bold">Resume Builder</h2>

          <input name="name" placeholder="Name" onChange={handleChange} className="w-full p-2 border rounded" />
          <input name="email" placeholder="Email" onChange={handleChange} className="w-full p-2 border rounded" />
          <input name="phone" placeholder="Phone" onChange={handleChange} className="w-full p-2 border rounded" />

          <textarea name="summary" placeholder="Summary" onChange={handleChange} className="w-full p-2 border rounded" />
          <textarea name="skills" placeholder="Skills" onChange={handleChange} className="w-full p-2 border rounded" />
          <textarea name="education" placeholder="Education" onChange={handleChange} className="w-full p-2 border rounded" />
          <textarea name="experience" placeholder="Experience" onChange={handleChange} className="w-full p-2 border rounded" />
          <textarea name="internships" placeholder="Internships" onChange={handleChange} className="w-full p-2 border rounded" />
          <textarea name="projects" placeholder="Projects" onChange={handleChange} className="w-full p-2 border rounded" />
          <textarea name="certifications" placeholder="Certifications" onChange={handleChange} className="w-full p-2 border rounded" />
          <textarea name="extracurricular" placeholder="Activities" onChange={handleChange} className="w-full p-2 border rounded" />

          <button
            onClick={downloadPDF}
            className="bg-purple-600 text-white p-2 rounded w-full"
          >
            Download PDF
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div>

          {/* TEMPLATE BUTTONS */}
          <div className="flex flex-wrap gap-2 mb-4">
            <button onClick={() => setTemplate("template1")} className="border px-3 py-1 text-sm">T1</button>
            <button onClick={() => setTemplate("template2")} className="border px-3 py-1 text-sm">T2</button>
            <button onClick={() => setTemplate("template3")} className="border px-3 py-1 text-sm">T3</button>
            <button onClick={() => setTemplate("template4")} className="border px-3 py-1 text-sm">T4</button>
          </div>

          {/* PREVIEW */}
          <div ref={resumeRef} className="bg-white shadow-md rounded overflow-hidden text-sm md:text-base">

            {/* TEMPLATE 1 */}
            {template === "template1" && (
              <div>
                <div className="bg-gray-700 text-white p-4">
                  <h1 className="text-lg md:text-xl font-bold">{formData.name}</h1>
                  <p className="text-xs md:text-sm">{formData.email} | {formData.phone}</p>
                </div>

                <div className="p-4 space-y-2">
                  <AllSections formData={formData} />
                </div>
              </div>
            )}

            {/* TEMPLATE 2 */}
            {template === "template2" && (
              <div className="p-4 md:p-6 text-center">
                <h1 className="text-xl md:text-2xl tracking-widest">{formData.name}</h1>
                <p className="text-sm">{formData.email}</p>
                <hr className="my-3" />

                <div className="text-left space-y-2">
                  <AllSections formData={formData} />
                </div>
              </div>
            )}

            {/* TEMPLATE 3 */}
            {template === "template3" && (
              <div className="p-4 md:p-6 space-y-3">
                <h1 className="text-lg md:text-xl font-bold">{formData.name}</h1>
                <p className="text-sm">{formData.email}</p>

                <AllSections formData={formData} />
              </div>
            )}

            {/* TEMPLATE 4 (FIXED RESPONSIVE SIDEBAR) */}
            {template === "template4" && (
              <div className="flex flex-col md:flex-row">

                {/* LEFT */}
                <div className="w-full md:w-1/3 bg-gray-200 p-4 space-y-3">
                  <h2 className="font-bold">{formData.name}</h2>
                  <p className="text-sm">{formData.email}</p>

                  <Section title="Skills" content={formData.skills} />
                  <Section title="Education" content={formData.education} />
                  <Section title="Certifications" content={formData.certifications} />
                  <Section title="Activities" content={formData.extracurricular} />
                </div>

                {/* RIGHT */}
                <div className="w-full md:w-2/3 p-4 space-y-2">
                  <Section title="Summary" content={formData.summary} />
                  <Section title="Experience" content={formData.experience} />
                  <Section title="Internships" content={formData.internships} />
                  <Section title="Projects" content={formData.projects} />
                </div>

              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
};

/* 🔥 ALL SECTIONS HELPER */
const AllSections = ({ formData }) => (
  <>
    <Section title="Summary" content={formData.summary} />
    <Section title="Skills" content={formData.skills} />
    <Section title="Education" content={formData.education} />
    <Section title="Experience" content={formData.experience} />
    <Section title="Internships" content={formData.internships} />
    <Section title="Projects" content={formData.projects} />
    <Section title="Certifications" content={formData.certifications} />
    <Section title="Activities" content={formData.extracurricular} />
  </>
);

const Section = ({ title, content }) => (
  <div>
    <h2 className="font-semibold border-b text-sm md:text-base">{title}</h2>
    <p className="text-xs md:text-sm mt-1 whitespace-pre-line">
      {content || "..."}
    </p>
  </div>
);

export default ResumeBuilder;