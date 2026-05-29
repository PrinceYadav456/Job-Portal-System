import React, { useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import Navbar from "./shared/Navbar";

// Configure the worker for PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/legacy/build/pdf.worker.mjs',
  import.meta.url
).toString();

const AtsChecker = () => {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState('');

  // ---------- PDF text extraction ----------
  const extractTextFromPDF = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map((item) => item.str).join(' ');
      fullText += pageText + '\n';
    }
    return fullText;
  };

  // ---------- ATS Scoring Logic ----------
  const calculateATSScore = (resumeText, jobDesc) => {
    let score = 50; // base score

    // 1. Section detection
    const sections = ['experience', 'education', 'skills', 'work', 'projects'];
    let sectionsFound = 0;
    sections.forEach(section => {
      if (resumeText.toLowerCase().includes(section)) sectionsFound++;
    });
    score += (sectionsFound / sections.length) * 20;

    // 2. Keyword matching with job description (if provided)
    if (jobDesc && jobDesc.trim().length > 0) {
      const jobWords = jobDesc.toLowerCase().split(/\W+/).filter(w => w.length > 3);
      const uniqueJobWords = [...new Set(jobWords)];
      const resumeWords = resumeText.toLowerCase().split(/\W+/);
      let matchCount = 0;
      uniqueJobWords.forEach(word => {
        if (resumeWords.includes(word)) matchCount++;
      });
      const keywordScore = (matchCount / uniqueJobWords.length) * 30;
      score += keywordScore;
    } else {
      // Without JD, reward standard formatting
      if (resumeText.length > 500) score += 10;
      if (resumeText.match(/\d+%/g)) score += 5;
      if (resumeText.match(/\b(bachelor|master|phd|degree)\b/i)) score += 5;
    }

    // 3. Penalty for very short text
    if (resumeText.length < 300) score -= 20;

    return Math.min(100, Math.max(0, Math.floor(score)));
  };

  const generateSuggestions = (resumeText, score, jobDesc) => {
    const suggestions = [];

    if (score < 60) {
      suggestions.push("Your resume is too short or lacks key information. Expand your work experience and skills section.");
    }
    if (!resumeText.match(/\d+/g) || resumeText.match(/\d+/g).length < 5) {
      suggestions.push("Include quantifiable achievements (e.g., 'Increased sales by 20%'). Numbers catch recruiter attention.");
    }
    if (!resumeText.toLowerCase().includes('skills')) {
      suggestions.push("Add a dedicated 'Skills' section with both technical and soft skills.");
    }
    if (jobDesc && jobDesc.length > 0) {
      suggestions.push("Tailor your resume to the job description by including more keywords from the 'requirements' and 'responsibilities' sections.");
    } else {
      suggestions.push("For best results, provide the job description. The ATS can then check keyword alignment.");
    }
    suggestions.push("Use standard section headings (e.g., 'Work Experience', 'Education', 'Projects') so ATS can parse correctly.");
    suggestions.push("Save your resume as a text-based PDF (not a scanned image) and avoid columns, tables, or graphics.");

    return suggestions.slice(0, 5);
  };

  const generateSectionFeedback = (resumeText) => {
    const sections = [];

    // Contact Info
    const hasEmail = /[\w.-]+@[\w.-]+\.\w+/.test(resumeText);
    const hasPhone = /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/.test(resumeText);
    sections.push({
      name: "Contact Information",
      feedback: hasEmail && hasPhone ? "Complete and professional." : (hasEmail ? "Missing phone number." : "Missing email or phone number."),
      score: hasEmail && hasPhone ? 90 : 50
    });

    // Work Experience
    const hasExperience = resumeText.toLowerCase().includes('experience') || resumeText.toLowerCase().includes('work');
    const hasActionVerbs = /(achieved|improved|increased|developed|led|managed|created|designed)/i.test(resumeText);
    sections.push({
      name: "Work Experience",
      feedback: hasExperience ? (hasActionVerbs ? "Good use of action verbs and experience details." : "Add more action verbs and quantify results.") : "Missing work experience section – crucial for ATS.",
      score: hasExperience ? (hasActionVerbs ? 80 : 55) : 30
    });

    // Skills
    const skillsList = ['javascript', 'python', 'java', 'react', 'node', 'sql', 'html', 'css', 'project management', 'leadership', 'communication'];
    let foundSkills = 0;
    skillsList.forEach(skill => {
      if (resumeText.toLowerCase().includes(skill)) foundSkills++;
    });
    const skillScore = Math.min(100, (foundSkills / skillsList.length) * 100);
    sections.push({
      name: "Skills",
      feedback: foundSkills > 3 ? `Found ${foundSkills} relevant skills. Keep adding more specific to the job.` : "Add more hard and soft skills relevant to the position.",
      score: Math.floor(skillScore)
    });

    // Education
    const hasEducation = /(bachelor|master|phd|b\.?s\.?|m\.?s\.?|b\.?a\.?|m\.?a\.?|degree|university|college)/i.test(resumeText);
    sections.push({
      name: "Education",
      feedback: hasEducation ? "Education section present. Consider adding GPA if >3.0 and relevant coursework." : "Missing education details. ATS often filters by degree requirements.",
      score: hasEducation ? 75 : 40
    });

    return sections;
  };

  // ---------- Form Handlers ----------
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setError('Please upload a PDF file only.');
        setResumeFile(null);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('File size should be less than 5MB.');
        setResumeFile(null);
        return;
      }
      setError('');
      setResumeFile(file);
      setAnalysisResult(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resumeFile) {
      setError('Please select a resume file (PDF) to analyze.');
      return;
    }

    setError('');
    setAnalysisResult(null);
    setLoading(true);

    try {
      // Extract text from PDF
      const resumeText = await extractTextFromPDF(resumeFile);
      if (!resumeText || resumeText.trim().length === 0) {
        throw new Error('Could not extract text from PDF. Ensure it is not a scanned/image-based PDF.');
      }

      // Run analysis
      const score = calculateATSScore(resumeText, jobDescription);
      const suggestions = generateSuggestions(resumeText, score, jobDescription);
      const sections = generateSectionFeedback(resumeText);

      setAnalysisResult({ score, suggestions, sections });
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResumeFile(null);
    setJobDescription('');
    setAnalysisResult(null);
    setError('');
    const fileInput = document.getElementById('resume-upload');
    if (fileInput) fileInput.value = '';
  };

  // Helper UI functions
  const getScoreColor = (score) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score) => {
    if (score >= 70) return 'bg-green-600';
    if (score >= 50) return 'bg-yellow-600';
    return 'bg-red-600';
  };

  // ---------- JSX ----------
  return (
    <>
      <Navbar />
    
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-700 px-6 py-8 text-white">
          <h1 className="text-3xl font-bold">ATS Resume Scanner & Optimizer</h1>
          <p className="mt-2 text-blue-100">
            Analyze your resume against ATS criteria and get actionable improvements
          </p>
        </div>

        {/* Main Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Job Description Field */}
            <div>
              <label htmlFor="jobDescription" className="block text-sm font-semibold text-gray-700 mb-2">
                Job Description (Optional)
              </label>
              <textarea
                id="jobDescription"
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Paste the job description here to get targeted suggestions for better match..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
              <p className="mt-1 text-xs text-gray-500">
                Providing a job description helps tailor the analysis to specific role requirements.
              </p>
            </div>

            {/* Resume Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Upload Resume (PDF only)
              </label>
              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor="resume-upload"
                  className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg className="w-8 h-8 mb-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                    </svg>
                    <p className="mb-1 text-sm text-gray-600">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">PDF (Max 5MB)</p>
                  </div>
                  <input
                    id="resume-upload"
                    type="file"
                    className="hidden"
                    accept="application/pdf"
                    onChange={handleFileChange}
                  />
                </label>
              </div>
              {resumeFile && (
                <div className="mt-2 flex items-center text-sm text-green-600">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span>Selected: {resumeFile.name}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setResumeFile(null);
                      document.getElementById('resume-upload').value = '';
                      setAnalysisResult(null);
                    }}
                    className="ml-3 text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Error Display */}
            {error && (
              <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                {error}
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading || !resumeFile}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold text-white transition ${
                  loading || !resumeFile
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {loading ? 'Analyzing...' : 'Analyze Resume'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-100 transition"
              >
                Reset
              </button>
            </div>
          </form>

          {/* Results Section */}
          {analysisResult && (
            <div className="mt-8 space-y-6 animate-fadeIn">
              <div className="border-t pt-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Analysis Results</h2>

                {/* Score Card */}
                <div className="bg-gray-100 rounded-xl p-6 mb-6">
                  <div className="flex flex-col md:flex-row items-center justify-between">
                    <div className="text-center md:text-left mb-4 md:mb-0">
                      <p className="text-gray-600 font-medium">Overall ATS Score</p>
                      <div className={`text-5xl font-bold ${getScoreColor(analysisResult.score)}`}>
                        {analysisResult.score}%
                      </div>
                    </div>
                    <div className="w-full md:w-1/2">
                      <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getScoreBgColor(analysisResult.score)} transition-all duration-500`}
                          style={{ width: `${analysisResult.score}%` }}
                        ></div>
                      </div>
                      <p className="text-sm text-gray-500 mt-2 text-center">
                        {analysisResult.score >= 70
                          ? 'Excellent! Your resume is well-optimized for ATS.'
                          : analysisResult.score >= 50
                          ? 'Good, but there is room for improvement.'
                          : 'Your resume needs significant improvements to pass ATS filters.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* General Suggestions */}
                {analysisResult.suggestions && analysisResult.suggestions.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center">
                      <svg className="w-5 h-5 mr-2 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                      </svg>
                      Key Improvements
                    </h3>
                    <ul className="space-y-2">
                      {analysisResult.suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start">
                          <span className="inline-block w-5 h-5 bg-blue-100 text-blue-600 rounded-full text-xs flex items-center justify-center mt-0.5 mr-3">
                            {index + 1}
                          </span>
                          <span className="text-gray-700">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Section-wise Feedback */}
                {analysisResult.sections && analysisResult.sections.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center">
                      <svg className="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                      </svg>
                      Section-wise Analysis
                    </h3>
                    <div className="grid gap-4 md:grid-cols-2">
                      {analysisResult.sections.map((section, idx) => (
                        <div key={idx} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-gray-800 text-lg">{section.name}</h4>
                            {section.score && (
                              <span className={`text-sm font-semibold px-2 py-1 rounded ${getScoreBgColor(section.score)} text-white`}>
                                {section.score}%
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 text-sm">{section.feedback}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Call to Action */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                <p className="text-sm text-blue-800">
                  💡 <span className="font-semibold">Pro Tip:</span> Use relevant keywords from the job description,
                  keep formatting simple (no columns/tables), and save your resume as a standard PDF for best ATS results.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
    </>
  );
};

export default AtsChecker;