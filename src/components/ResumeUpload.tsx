'use client';

import { useState, useRef } from 'react';

interface ResumeUploadProps {
  resume: string;
  setResume: (resume: string) => void;
}

export default function ResumeUpload({ resume, setResume }: ResumeUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setResume(content);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'text/plain') {
      handleFileUpload(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'text/plain') {
      handleFileUpload(file);
    }
  };

  const loadExampleResume = () => {
    const exampleResume = `John Smith
Frontend Developer
Phone: (555) 123-4567 | Email: john.smith@email.com | Location: San Francisco, CA

Technical Skills
• Proficient in React, Vue.js, Angular frontend frameworks
• Expert in JavaScript, TypeScript, HTML5, CSS3
• Familiar with Node.js, Express, MongoDB
• Experience with Git version control
• Knowledge of Docker, AWS cloud services

Work Experience
Frontend Developer | TechCorp Inc. | June 2021 - Present
• Responsible for frontend development of core company products using React + TypeScript stack
• Participated in product requirement analysis, technical solution design, and code review
• Optimized page performance, improved user experience, increased page load speed by 30%
• Collaborated with backend team to complete API integration
• Mentored junior developers to improve overall team technical level

Frontend Development Intern | WebStart Company | July 2020 - May 2021
• Participated in multiple frontend development projects
• Learned and applied latest frontend technologies
• Assisted team in completing product iterations

Education
Computer Science | Stanford University | September 2016 - June 2020
• Major courses: Data Structures, Algorithm Design, Software Engineering
• Received Dean's List recognition

Project Experience
E-commerce Platform Frontend | March 2021 - August 2021
• Developed large-scale e-commerce platform frontend using React + Redux
• Implemented user registration/login, product display, shopping cart, order management features
• Adopted component-based development to improve code reusability
• Project launch resulted in 50% user growth

Personal Blog System | September 2020 - December 2020
• Developed personal blog system using Vue.js + Node.js
• Implemented article publishing, category management, comment system features
• Deployed to AWS server with HTTPS support`;

    setResume(exampleResume);
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Resume</h3>
      
      {!resume ? (
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
        >
          <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="mt-4">
            <p className="text-sm text-gray-600">
              Drag .txt file here, or{' '}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="text-blue-600 hover:text-blue-500 font-medium"
              >
                click to select file
              </button>
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Supports .txt format files
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".txt"
            onChange={handleFileInput}
            className="hidden"
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-green-600 font-medium">✓ Resume uploaded</span>
            <button
              onClick={() => setResume('')}
              className="text-sm text-red-600 hover:text-red-500"
            >
              Re-upload
            </button>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 max-h-40 overflow-y-auto">
            <pre className="text-xs text-gray-700 whitespace-pre-wrap">{resume}</pre>
          </div>
        </div>
      )}

      <div className="mt-4">
        <button
          onClick={loadExampleResume}
          className="text-sm text-blue-600 hover:text-blue-500 font-medium"
        >
          Use example resume
        </button>
      </div>
    </div>
  );
}
