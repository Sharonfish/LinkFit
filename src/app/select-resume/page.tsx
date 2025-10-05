'use client';

import React, { useState } from 'react';
import { FileText, Star, CheckCircle, ArrowRight, Sparkles, Award, Briefcase, GraduationCap, User, Calendar, MapPin, Phone, Mail } from 'lucide-react';
import Navigation from '../../components/Navigation';

export default function SelectResumePage() {
  const [selectedResume, setSelectedResume] = useState<number>(0);

  const resumes = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Software Engineer",
      experience: "3 years",
      education: "B.S. Computer Science",
      skills: ["JavaScript", "React", "Node.js", "Python"],
      matchScore: 85,
      isRecommended: true,
      strengths: [
        "Strong technical background",
        "Relevant project experience",
        "Good education match"
      ],
      content: `Sarah Johnson
Software Engineer
Email: sarah.johnson@email.com | Phone: (555) 123-4567

Professional Summary
Software engineer with 3 years of experience in web development. Worked on various projects using modern technologies.

Experience
Software Developer | Tech Solutions Inc | 2022 - Present
• Developed web applications
• Worked with team members on projects
• Fixed bugs and improved code

Junior Developer | StartupXYZ | 2021 - 2022
• Helped build features for the main product
• Participated in code reviews

Skills
JavaScript, HTML, CSS, Git

Education
B.S. Computer Science, State University (2021)`
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "Full Stack Developer",
      experience: "5 years",
      education: "M.S. Computer Science",
      skills: ["React", "TypeScript", "AWS", "Docker", "Python"],
      matchScore: 72,
      isRecommended: false,
      strengths: [
        "Advanced technical skills",
        "Cloud experience",
        "Leadership experience"
      ],
      content: `Michael Chen
Full Stack Developer
Email: michael.chen@email.com | Phone: (555) 987-6543

Professional Summary
Experienced Full Stack Developer with 5+ years of experience building scalable web applications. Passionate about clean code and modern development practices.

Experience
Senior Full Stack Developer | TechCorp | 2021 - Present
• Led development of microservices architecture serving 1M+ users
• Implemented CI/CD pipelines reducing deployment time by 60%
• Mentored 3 junior developers and conducted code reviews
• Optimized database queries improving performance by 40%

Full Stack Developer | WebStart Inc | 2019 - 2021
• Built responsive web applications using React and Node.js
• Integrated third-party APIs and payment systems
• Collaborated with design team to implement pixel-perfect UIs

Skills
React, TypeScript, Node.js, Python, AWS, Docker, PostgreSQL, Git

Education
M.S. Computer Science, Stanford University (2019)
B.S. Computer Science, UC Berkeley (2017)

Certifications
AWS Certified Developer Associate
Google Cloud Professional Developer`
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      title: "Frontend Engineer",
      experience: "2 years",
      education: "B.S. Software Engineering",
      skills: ["Vue.js", "JavaScript", "CSS", "Figma"],
      matchScore: 78,
      isRecommended: false,
      strengths: [
        "Strong design skills",
        "Modern frontend technologies",
        "User experience focus"
      ],
      content: `Emily Rodriguez
Frontend Engineer
Email: emily.rodriguez@email.com | Phone: (555) 456-7890

Professional Summary
Creative Frontend Engineer with 2 years of experience building beautiful and functional user interfaces. Passionate about user experience and modern web technologies.

Experience
Frontend Engineer | DesignStudio | 2022 - Present
• Developed responsive web applications using Vue.js and JavaScript
• Collaborated with UX designers to implement user-centered designs
• Optimized frontend performance resulting in 30% faster load times
• Created reusable component library used across 5+ projects

Junior Frontend Developer | Creative Agency | 2021 - 2022
• Built landing pages and marketing websites
• Implemented responsive designs for mobile and desktop
• Worked with design team to ensure pixel-perfect implementations

Skills
Vue.js, JavaScript, HTML, CSS, Figma, Adobe Creative Suite, Git

Education
B.S. Software Engineering, University of Washington (2021)

Projects
• E-commerce platform with 50K+ monthly users
• Mobile-first responsive website for local business
• Interactive data visualization dashboard`
    },
    {
      id: 4,
      name: "David Kim",
      title: "Backend Developer",
      experience: "4 years",
      education: "B.S. Computer Science",
      skills: ["Java", "Spring Boot", "MySQL", "Redis", "Kubernetes"],
      matchScore: 68,
      isRecommended: false,
      strengths: [
        "Strong backend expertise",
        "System architecture experience",
        "Database optimization skills"
      ],
      content: `David Kim
Backend Developer
Email: david.kim@email.com | Phone: (555) 321-0987

Professional Summary
Backend Developer with 4 years of experience building robust and scalable server-side applications. Expert in Java ecosystem and distributed systems.

Experience
Backend Developer | Enterprise Solutions | 2020 - Present
• Designed and implemented RESTful APIs serving 500K+ requests daily
• Optimized database queries reducing response time by 50%
• Implemented caching strategies using Redis improving performance by 40%
• Collaborated with DevOps team on containerization and deployment

Software Developer | StartupCo | 2019 - 2020
• Built backend services using Java and Spring Boot
• Implemented authentication and authorization systems
• Worked with frontend team to integrate APIs

Skills
Java, Spring Boot, MySQL, Redis, Docker, Kubernetes, Git, REST APIs

Education
B.S. Computer Science, MIT (2019)

Certifications
Oracle Certified Java Developer
Spring Professional Certification`
    }
  ];

  const handleSelectResume = (resumeId: number) => {
    setSelectedResume(resumeId);
  };

  const handleContinue = () => {
    const resume = resumes[selectedResume];
    if (resume) {
      // Navigate to LinkFit AI with selected resume and job data
      const urlParams = new URLSearchParams(window.location.search);
      const jobData = urlParams.get('job');
      window.location.href = `/?job=${jobData}&resume=${encodeURIComponent(JSON.stringify(resume))}`;
    }
  };

  const getMatchColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const currentResume = resumes[selectedResume];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Select Your Resume</h1>
          <p className="text-gray-600">Choose the resume that best matches your target job. Click on a resume to preview it.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Resume List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Your Resumes
                </h2>
              </div>
              
              <div className="p-4 space-y-3">
                {resumes.map((resume, index) => (
                  <div
                    key={resume.id}
                    onClick={() => handleSelectResume(index)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${
                      selectedResume === index 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-gray-900 truncate">{resume.name}</h3>
                          {resume.isRecommended && (
                            <Star className="w-4 h-4 text-yellow-500" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{resume.title}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">{resume.experience}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getMatchColor(resume.matchScore)}`}>
                            {resume.matchScore}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Resume Preview */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Resume Preview
                  </h2>
                  <div className="flex items-center space-x-2">
                    {currentResume.isRecommended && (
                      <div className="flex items-center space-x-1 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-sm">
                        <Star className="w-4 h-4" />
                        <span>Recommended</span>
                      </div>
                    )}
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${
                      currentResume.matchScore >= 90 ? 'bg-green-500' :
                      currentResume.matchScore >= 80 ? 'bg-blue-500' :
                      currentResume.matchScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}>
                      {currentResume.matchScore}% Match
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-6 max-h-[600px] overflow-y-auto">
                {/* Resume Header */}
                <div className="border-b pb-4 mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">{currentResume.name}</h3>
                  <p className="text-lg text-gray-600">{currentResume.title}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-1" />
                      {currentResume.experience}
                    </div>
                    <div className="flex items-center">
                      <GraduationCap className="w-4 h-4 mr-1" />
                      {currentResume.education}
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">Key Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentResume.skills.map((skill: string, idx: number) => (
                      <span key={idx} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Strengths */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">Strengths</h4>
                  <ul className="space-y-2">
                    {currentResume.strengths.map((strength: string, idx: number) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Resume Content Preview */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">Resume Content</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
                      {currentResume.content}
                    </pre>
                  </div>
                </div>

                {/* AI Recommendation */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Award className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-800">AI Analysis</span>
                  </div>
                  <p className="text-sm text-green-700">
                    This resume shows strong alignment with the target position. The combination of technical skills, 
                    experience level, and educational background makes it an excellent match for the role.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="mt-6 text-center">
          <button
            onClick={handleContinue}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors duration-200 flex items-center mx-auto"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Continue to LinkFit AI with {currentResume.name}
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
}
