'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle, AlertCircle, Lightbulb, ArrowRight, Edit3, Upload, FileText, Target, Zap, Star } from 'lucide-react';
import Navigation from '../components/Navigation';

export default function Home() {
  const [resume, setResume] = useState<string>('');
  const [jobDescription, setJobDescription] = useState<string>('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [selectedResume, setSelectedResume] = useState<any>(null);
  const [appliedSuggestions, setAppliedSuggestions] = useState<Set<number>>(new Set());
  const [hoveredSuggestion, setHoveredSuggestion] = useState<number | null>(null);
  const [resumeContent, setResumeContent] = useState<string>('');

  // Check for job and resume data from URL parameters
  React.useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const jobParam = urlParams.get('job');
    const resumeParam = urlParams.get('resume');
    
    if (jobParam) {
      try {
        const jobData = JSON.parse(decodeURIComponent(jobParam));
        setSelectedJob(jobData);
        setJobDescription(`${jobData.title} - ${jobData.company}

Location: ${jobData.location}
Type: ${jobData.type}
Salary: ${jobData.salary}

Job Description:
${jobData.description}

Requirements:
${jobData.requirements.map((req: string) => `• ${req}`).join('\n')}

Benefits:
${jobData.benefits.join(', ')}`);
      } catch (error) {
        console.error('Error parsing job data:', error);
      }
    }

    if (resumeParam) {
      try {
        const resumeData = JSON.parse(decodeURIComponent(resumeParam));
        setSelectedResume(resumeData);
        setResume(resumeData.content);
      } catch (error) {
        console.error('Error parsing resume data:', error);
      }
    }
  }, []);

  const sampleResume = {
    name: "Sarah Johnson",
    title: "Software Engineer",
    email: "sarah.johnson@email.com",
    phone: "(555) 123-4567",
    summary: "Software engineer with 3 years of experience in full-stack development. Strong foundation in data structures, algorithms, and software design principles. Passionate about learning new technologies and contributing to innovative projects.",
    experience: [
      {
        title: "Software Developer",
        company: "Tech Solutions Inc",
        duration: "2022 - Present",
        points: [
          "Developed scalable web applications using Java and Python",
          "Implemented RESTful APIs and database optimization techniques",
          "Collaborated on algorithm optimization projects, improving performance by 40%",
          "Participated in competitive programming and solved 200+ LeetCode problems"
        ]
      },
      {
        title: "Junior Developer",
        company: "StartupXYZ",
        duration: "2021 - 2022",
        points: [
          "Built features using Java Spring Boot and Python Django",
          "Participated in code reviews and agile development processes",
          "Contributed to open-source projects on GitHub"
        ]
      }
    ],
    skills: ["Java", "Python", "JavaScript", "Data Structures", "Algorithms", "Git", "RESTful APIs", "Database Design"],
    education: "B.S. Computer Science, State University (2021)"
  };

  const jobPosting = `Software Engineer, Early Career, Campus - Google

The application window will be open until at least October 17, 2025.

Note: By applying to this position you will have an opportunity to share your preferred working location from the following: Mountain View, CA, USA; Cambridge, MA, USA; Kirkland, WA, USA; Los Angeles, CA, USA; New York, NY, USA; Pittsburgh, PA, USA; San Bruno, CA, USA; Seattle, WA, USA; USA.

Minimum qualifications:
• Bachelor's degree in Computer Science, related technical field, or equivalent practical experience.
• Programming experience in one or more general purpose programming languages.
• Interest and ability to learn other coding languages as needed.

Preferred qualifications:
• Master's degree in Computer Science or related technical field.
• Experience with one or more general purpose programming languages including but not limited to: Java, C/C++, C#, Objective C, Python, JavaScript, or Go.
• Experience with Google Cloud Platform products and services.
• Experience with machine learning algorithms and tools.
• Experience with data structures, algorithms, and software design.
• Interest and ability to learn other coding languages as needed.`;

  const loadExampleData = () => {
    const exampleResume = `Sarah Johnson
Software Engineer
Email: sarah.johnson@email.com | Phone: (555) 123-4567

Professional Summary
Software engineer with 3 years of experience in full-stack development. Strong foundation in data structures, algorithms, and software design principles. Passionate about learning new technologies and contributing to innovative projects.

Experience
Software Developer | Tech Solutions Inc | 2022 - Present
• Developed scalable web applications using Java and Python
• Implemented RESTful APIs and database optimization techniques
• Collaborated on algorithm optimization projects, improving performance by 40%
• Participated in competitive programming and solved 200+ LeetCode problems

Junior Developer | StartupXYZ | 2021 - 2022
• Built features using Java Spring Boot and Python Django
• Participated in code reviews and agile development processes
• Contributed to open-source projects on GitHub

Skills
Java, Python, JavaScript, Data Structures, Algorithms, Git, RESTful APIs, Database Design

Education
B.S. Computer Science, State University (2021)
Relevant Coursework: Data Structures, Algorithms, Software Engineering, Database Systems`;

    setResume(exampleResume);
    setJobDescription(jobPosting);
  };

  const suggestions = [
    {
      id: 1,
      type: "summary",
      priority: "high",
      title: "Strengthen Your Professional Summary for Google",
      current: "Software engineer with 3 years of experience in web development. Worked on various projects using modern technologies.",
      suggested: "Full-stack Software Engineer with 3+ years of experience in Java, Python, and JavaScript. Strong in algorithms and design, eager to contribute to Google projects and grow with Google Cloud Platform.",
      reason: "Google values passion for technology and learning. Emphasize relevant programming languages and show enthusiasm for Google's ecosystem.",
      impact: "+25% match score",
      linkedinBenefit: "💡 LinkedIn Profile Tip: Update your headline to 'Software Engineer | Java & Python Developer | Google Cloud Enthusiast' and add a summary like 'Passionate about building scalable systems and eager to contribute to Google's mission of organizing the world's information.'"
    },
    {
      id: 2,
      type: "experience",
      priority: "high",
      title: "Add Google-Relevant Technical Projects",
      current: "Developed web applications",
      suggested: "Built scalable web applications using Java Spring Boot and Python Django, implementing RESTful APIs and database optimization techniques. Developed a personal project using Google Cloud Platform services including Cloud Storage and Compute Engine.",
      reason: "Google values hands-on experience with their technologies and scalable system design. Show specific technical implementations.",
      impact: "+28% match score",
      linkedinBenefit: "💡 LinkedIn Profile Tip: Add a 'Projects' section to your LinkedIn profile featuring: 'Personal Cloud Project: Built a scalable web application using Google Cloud Platform, implementing microservices architecture and achieving 99.9% uptime.' Include a link to your GitHub repository."
    },
    {
      id: 3,
      type: "experience",
      priority: "high",
      title: "Highlight Algorithm and Data Structure Experience",
      current: "Worked with team members on projects",
      suggested: "Collaborated on algorithm optimization projects, implementing efficient sorting and searching algorithms that improved application performance by 40%. Participated in competitive programming and solved 200+ LeetCode problems focusing on dynamic programming and graph algorithms.",
      reason: "Google heavily emphasizes algorithmic thinking and problem-solving skills. Show concrete examples of algorithm work.",
      impact: "+22% match score",
      linkedinBenefit: "💡 LinkedIn Profile Tip: Add 'Algorithm Design' and 'Problem Solving' as skills. Share posts about your coding challenges and include a link to your LeetCode profile in your summary. Example: 'Solved 200+ coding problems on LeetCode with focus on dynamic programming and graph algorithms.'"
    },
    {
      id: 4,
      type: "skills",
      priority: "critical",
      title: "Add Google Technology Stack",
      current: "JavaScript, HTML, CSS, Git",
      suggested: "Java, Python, C++, JavaScript, Google Cloud Platform, Git, Data Structures, Algorithms, Machine Learning, TensorFlow, RESTful APIs, Microservices, Docker, Kubernetes",
      reason: "Google specifically mentions Java, C++, Python, and Go as preferred languages. Google Cloud Platform experience is highly valued.",
      impact: "+35% match score",
      linkedinBenefit: "💡 LinkedIn Profile Tip: Add these skills to your LinkedIn profile: 'Java', 'Python', 'C++', 'Google Cloud Platform', 'Data Structures', 'Algorithms'. Get endorsements from colleagues and add a 'Licenses & Certifications' section with 'Google Cloud Platform Fundamentals' if you have it."
    },
    {
      id: 5,
      type: "experience",
      priority: "medium",
      title: "Emphasize Learning and Adaptability",
      current: "Fixed bugs and improved code",
      suggested: "Demonstrated strong learning agility by mastering 3 new programming languages (Python, Java, Go) within 6 months and contributing to open-source projects. Implemented automated testing and CI/CD pipelines, reducing deployment time by 60%.",
      reason: "Google values continuous learning and adaptability. Show your ability to learn new technologies quickly.",
      impact: "+18% match score",
      linkedinBenefit: "💡 LinkedIn Profile Tip: Share learning milestones on LinkedIn. Post about your journey learning new technologies: 'Just completed a 3-month deep dive into Google Cloud Platform and built my first microservice! Excited to continue exploring GCP's capabilities.' This shows continuous learning to recruiters."
    },
    {
      id: 6,
      type: "new-section",
      priority: "high",
      title: "Add Google-Specific Certifications",
      current: "Not present",
      suggested: "Add section with Google Cloud certifications: Google Cloud Platform Fundamentals, Associate Cloud Engineer, or Professional Cloud Developer certifications",
      reason: "Google Cloud certifications demonstrate commitment to Google's ecosystem and validate your technical skills.",
      impact: "+20% match score",
      linkedinBenefit: "💡 LinkedIn Profile Tip: Add Google Cloud certifications to your 'Licenses & Certifications' section. If you don't have them yet, add 'Pursuing Google Cloud Platform Associate Cloud Engineer Certification' to show your commitment. Share your certification journey on LinkedIn."
    },
    {
      id: 7,
      type: "linkedin",
      priority: "high",
      title: "Optimize LinkedIn for Google Recruiters",
      current: "Basic LinkedIn profile",
      suggested: "Complete LinkedIn profile with Google-focused keywords, detailed project descriptions, and recommendations from technical mentors",
      reason: "Google recruiters actively search LinkedIn for candidates. Use relevant keywords and showcase your technical projects prominently.",
      impact: "+25% match score",
      linkedinBenefit: "💡 LinkedIn Profile Tip: Use these keywords in your headline and summary: 'Software Engineer', 'Java Developer', 'Google Cloud Platform', 'Data Structures', 'Algorithms'. Add a compelling summary: 'Passionate software engineer with strong foundation in Java, Python, and data structures. Currently exploring Google Cloud Platform and excited about contributing to Google's innovative projects.'"
    },
    {
      id: 8,
      type: "linkedin",
      priority: "medium",
      title: "Connect with Google Employees",
      current: "Limited professional connections",
      suggested: "Connect with Google employees, join Google Developer Groups, and engage with Google's technical content",
      reason: "Networking with Google employees increases your visibility and provides insights into Google's culture and expectations.",
      impact: "+15% match score",
      linkedinBenefit: "💡 LinkedIn Profile Tip: Search for 'Google Software Engineer' on LinkedIn and connect with current employees. Join groups like 'Google Developers' and 'Google Cloud Platform Users'. Engage with Google's technical blog posts and share your thoughts. Example: Comment on Google's AI blog posts with your technical insights."
    }
  ];

  const handleAnalyze = async () => {
    if (!resume || !jobDescription) {
      alert('Please upload your resume and enter job description first');
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate AI analysis process
    setTimeout(() => {
      const mockAnalysis = {
        matchScore: 48, // Current match score
        potentialScore: 86, // Potential score after improvements
        suggestions: suggestions,
        strengths: [
          'Relevant work experience in software development',
          'Educational background in Computer Science',
          'Basic technical skills foundation'
        ],
        improvements: [
          'Missing critical technologies (React, TypeScript, AWS)',
          'Lack of quantified achievements and metrics',
          'No leadership or mentoring experience highlighted',
          'Generic descriptions without specific impact'
        ]
      };
      
      setAnalysis(mockAnalysis);
      setIsAnalyzing(false);
      setShowSuggestions(true);
    }, 2000);
  };

  const getPriorityBadge = (priority: string) => {
    const styles = {
      critical: "bg-red-100 text-red-700 border-red-300",
      high: "bg-orange-100 text-orange-700 border-orange-300",
      medium: "bg-yellow-100 text-yellow-700 border-yellow-300",
      low: "bg-blue-100 text-blue-700 border-blue-300"
    };
    return styles[priority as keyof typeof styles] || styles.medium;
  };

  const handleApplySuggestion = (suggestionId: number) => {
    setAppliedSuggestions(prev => new Set([...prev, suggestionId]));
    
    // Apply the suggestion to resume content permanently
    const suggestion = suggestions.find(s => s.id === suggestionId);
    if (suggestion) {
      setResumeContent(prev => {
        if (prev) {
          return prev.replace(suggestion.current, suggestion.suggested);
        }
        return resume.replace(suggestion.current, suggestion.suggested);
      });
    }
  };

  const handleSuggestionHover = (suggestionId: number | null) => {
    setHoveredSuggestion(suggestionId);
  };

  const getResumeDisplayContent = () => {
    if (!resumeContent && !resume) return '';
    
    const currentContent = resumeContent || resume;
    
    if (hoveredSuggestion && !appliedSuggestions.has(hoveredSuggestion)) {
      const suggestion = suggestions.find(s => s.id === hoveredSuggestion);
      if (suggestion) {
        // Show the replacement effect only for non-applied suggestions
        return currentContent.replace(suggestion.current, `~~${suggestion.current}~~\n\n**${suggestion.suggested}**`);
      }
    }
    
    return currentContent;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navigation />
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-blue-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-3 rounded-lg">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">LinkFit AI</h1>
                <p className="text-gray-600">AI-Powered Resume Optimization for LinkedIn</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={loadExampleData}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <Zap className="w-4 h-4" />
                Load Demo Data
              </button>
              <button
                onClick={handleAnalyze}
                disabled={!resume || !jobDescription || isAnalyzing}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-all flex items-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Analyzing...
                  </>
                ) : showSuggestions ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Analysis Complete
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Analyze Resume
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Left Side - Current Resume */}
          <div className="lg:col-span-3">
            {/* Job Posting */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-6">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  {selectedJob ? `Applying to: ${selectedJob.title}` : 'Job You\'re Applying For'}
                </h2>
                {selectedJob && (
                  <div className="mt-2 text-sm text-indigo-100">
                    <span className="font-medium">{selectedJob.company}</span> • {selectedJob.location} • {selectedJob.salary}
                  </div>
                )}
              </div>
              <div className="p-4">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed max-h-[150px] overflow-y-auto">
                  {jobDescription || jobPosting}
                </pre>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Edit3 className="w-5 h-5" />
                  {selectedResume ? `Selected Resume: ${selectedResume.name}` : 'Your Current Resume'}
                </h2>
                {selectedResume && (
                  <div className="mt-2 text-sm text-blue-100">
                    <span className="font-medium">{selectedResume.title}</span> • {selectedResume.experience} • Match Score: {selectedResume.matchScore}%
                  </div>
                )}
              </div>
              
              <div className="p-6 space-y-6 max-h-[800px] overflow-y-auto">
                {selectedResume ? (
                  <div className="space-y-6">
                    <div className="border-b pb-4">
                      <h3 className="text-2xl font-bold text-gray-800">{selectedResume.name}</h3>
                      <p className="text-lg text-gray-600">{selectedResume.title}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <span>Experience: {selectedResume.experience}</span>
                        <span>Education: {selectedResume.education}</span>
                      </div>
                      {appliedSuggestions.size > 0 && (
                        <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm font-semibold text-green-800">
                              {appliedSuggestions.size} suggestion{appliedSuggestions.size > 1 ? 's' : ''} applied
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-2">Key Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedResume.skills.map((skill: string, idx: number) => (
                          <span key={idx} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-2">Strengths</h4>
                      <ul className="space-y-1">
                        {selectedResume.strengths.map((strength: string, idx: number) => (
                          <li key={idx} className="flex items-center text-gray-700">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                            {strength}
          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Star className="w-5 h-5 text-green-600" />
                        <span className="font-semibold text-green-800">AI Recommendation</span>
                      </div>
                      <p className="text-sm text-green-700">
                        This resume has been selected as the best match for your target job with a {selectedResume.matchScore}% compatibility score.
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Header */}
                    <div className="border-b pb-4">
                      <h3 className="text-2xl font-bold text-gray-800">{sampleResume.name}</h3>
                      <p className="text-lg text-gray-600">{sampleResume.title}</p>
                      <p className="text-sm text-gray-500 mt-2">
                        {sampleResume.email} | {sampleResume.phone}
                      </p>
                    </div>

                    {/* Summary */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-2">Professional Summary</h4>
                      <p className="text-gray-700 leading-relaxed">
                        {appliedSuggestions.has(1) ? (
                          <span className="text-gray-700">
                            {suggestions.find(s => s.id === 1)?.suggested}
                          </span>
                        ) : hoveredSuggestion === 1 ? (
                          <span>
                            <span className="line-through opacity-50">{sampleResume.summary}</span>
                            <br />
                            <span className="text-green-600 font-semibold bg-green-50 p-2 rounded">
                              {suggestions.find(s => s.id === 1)?.suggested}
                            </span>
                          </span>
                        ) : (
                          sampleResume.summary
                        )}
                      </p>
                    </div>

                    {/* Experience */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-3">Experience</h4>
                      <div className="space-y-4">
                        {sampleResume.experience.map((exp, idx) => (
                          <div key={idx}>
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="font-semibold text-gray-800">{exp.title}</p>
                                <p className="text-gray-600">{exp.company}</p>
                              </div>
                              <span className="text-sm text-gray-500">{exp.duration}</span>
                            </div>
                            <ul className="mt-2 space-y-1 ml-4">
                              {exp.points.map((point, pidx) => {
                                const isApplied2 = appliedSuggestions.has(2) && point.includes("Developed web applications");
                                const isApplied3 = appliedSuggestions.has(3) && point.includes("Worked with team members");
                                const isApplied5 = appliedSuggestions.has(5) && point.includes("Fixed bugs and improved code");
                                
                                const isHovered2 = hoveredSuggestion === 2 && point.includes("Developed web applications") && !appliedSuggestions.has(2);
                                const isHovered3 = hoveredSuggestion === 3 && point.includes("Worked with team members") && !appliedSuggestions.has(3);
                                const isHovered5 = hoveredSuggestion === 5 && point.includes("Fixed bugs and improved code") && !appliedSuggestions.has(5);
                                
                                return (
                                  <li key={pidx} className="text-gray-700 text-sm list-disc">
                                    {isApplied2 ? (
                                      <span className="text-gray-700 text-sm">
                                        {suggestions.find(s => s.id === 2)?.suggested}
                                      </span>
                                    ) : isApplied3 ? (
                                      <span className="text-gray-700 text-sm">
                                        {suggestions.find(s => s.id === 3)?.suggested}
                                      </span>
                                    ) : isApplied5 ? (
                                      <span className="text-gray-700 text-sm">
                                        {suggestions.find(s => s.id === 5)?.suggested}
                                      </span>
                                    ) : isHovered2 || isHovered3 || isHovered5 ? (
                                      <span>
                                        <span className="line-through opacity-50">{point}</span>
                                        <br />
                                        <span className="text-green-600 font-semibold bg-green-50 p-1 rounded text-xs">
                                          {suggestions.find(s => s.id === (isHovered2 ? 2 : isHovered3 ? 3 : 5))?.suggested}
                                        </span>
                                      </span>
                                    ) : (
                                      point
                                    )}
          </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Skills */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {appliedSuggestions.has(4) ? (
                          // Show new skills when applied
                          suggestions.find(s => s.id === 4)?.suggested.split(', ').map((newSkill, idx) => (
                            <span key={`applied-${idx}`} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                              {newSkill}
                            </span>
                          ))
                        ) : (
                          <>
                            {sampleResume.skills.map((skill, idx) => (
                              <span key={idx} className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                                hoveredSuggestion === 4 ? 'bg-red-100 text-red-700 line-through opacity-50' : 'bg-gray-100 text-gray-700'
                              }`}>
                                {skill}
                              </span>
                            ))}
                            {hoveredSuggestion === 4 && (
                              <div className="flex flex-wrap gap-2">
                                {suggestions.find(s => s.id === 4)?.suggested.split(', ').map((newSkill, idx) => (
                                  <span key={`new-${idx}`} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
                                    {newSkill}
                                  </span>
                                ))}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    {/* Education */}
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-2">Education</h4>
                      <p className="text-gray-700">{sampleResume.education}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Job Posting and AI Suggestions */}
          <div className="lg:col-span-2 space-y-4">
            {!showSuggestions ? (
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center">
                <Lightbulb className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Ready to Optimize?</h3>
                <p className="text-sm text-gray-600">
                  Click "Analyze Resume" to get AI-powered suggestions.
                </p>
              </div>
            ) : (
              <>
                {/* Match Score */}
                <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg p-4 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base font-semibold opacity-90">Current Score</h3>
                      <p className="text-3xl font-bold mt-1">{analysis?.matchScore}%</p>
                    </div>
                    <ArrowRight className="w-7 h-7" />
                    <div>
                      <h3 className="text-base font-semibold opacity-90">Potential</h3>
                      <p className="text-3xl font-bold mt-1 text-green-300">{analysis?.potentialScore}%</p>
                    </div>
                  </div>
                  <div className="w-full bg-blue-800 rounded-full h-3">
                    <div className="bg-green-400 h-3 rounded-full" style={{ width: `${analysis?.matchScore}%` }} />
                  </div>
                  <p className="text-sm mt-3 opacity-90">+{analysis?.potentialScore - analysis?.matchScore}% improvement possible</p>
                </div>

                {/* Suggestions List */}
                <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      AI Suggestions ({suggestions.length})
                    </h2>
                  </div>
                  
                  <div className="p-4 space-y-4 max-h-[800px] overflow-y-auto">
                    {suggestions.map((suggestion) => (
                      <div key={suggestion.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-gradient-to-br from-white to-gray-50">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-semibold text-gray-800 text-base flex-1">{suggestion.title}</h4>
                          <span className={`text-xs font-semibold px-2 py-1 rounded border ${getPriorityBadge(suggestion.priority)}`}>
                            {suggestion.priority.toUpperCase()}
                          </span>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded">
                            <p className="text-sm font-semibold text-red-700 mb-1">CURRENT:</p>
                            <p className="text-sm text-gray-700 italic">"{suggestion.current}"</p>
                          </div>
                          
                          <div className="bg-green-50 border-l-4 border-green-400 p-3 rounded">
                            <p className="text-sm font-semibold text-green-700 mb-1">SUGGESTED:</p>
                            <p className="text-sm text-gray-700 font-medium">"{suggestion.suggested}"</p>
                          </div>
                          
                          <div className="bg-blue-50 p-3 rounded">
                            <p className="text-sm font-semibold text-blue-700 mb-1">WHY THIS MATTERS:</p>
                            <p className="text-sm text-gray-700">{suggestion.reason}</p>
                          </div>
                          
                          {suggestion.linkedinBenefit && (
                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-400 p-3 rounded">
                              <p className="text-sm font-semibold text-blue-700 mb-1">LINKEDIN PROFILE TIP:</p>
                              <p className="text-sm text-gray-700">{suggestion.linkedinBenefit}</p>
                            </div>
                          )}
                          
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-green-600 flex items-center gap-1">
                              <CheckCircle className="w-4 h-4" />
                              Impact: {suggestion.impact}
                            </span>
                            <button 
                              onClick={() => handleApplySuggestion(suggestion.id)}
                              onMouseEnter={() => handleSuggestionHover(suggestion.id)}
                              onMouseLeave={() => handleSuggestionHover(null)}
                              disabled={appliedSuggestions.has(suggestion.id)}
                              className={`text-sm px-3 py-1 rounded transition-all duration-300 transform ${
                                appliedSuggestions.has(suggestion.id)
                                  ? 'bg-green-600 text-white cursor-not-allowed'
                                  : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 hover:shadow-lg'
                              }`}
                            >
                              {appliedSuggestions.has(suggestion.id) ? (
                                <span className="flex items-center gap-1">
                                  <CheckCircle className="w-3 h-3" />
                                  Applied
                                </span>
                              ) : (
                                'Apply'
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg p-5 text-center text-white">
                  <h3 className="text-xl font-bold mb-2">Apply All Suggestions</h3>
                  <p className="text-sm opacity-90 mb-4">Transform your resume in one click and boost your match score to {analysis?.potentialScore}%</p>
                  <button className="bg-white text-green-600 font-semibold py-3 px-8 rounded-lg hover:shadow-xl transition-all transform hover:scale-105">
                    Generate Optimized Resume
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
