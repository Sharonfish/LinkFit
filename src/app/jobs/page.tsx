'use client';

import { useState } from 'react';
import { Search, MapPin, Clock, DollarSign, Star, Bookmark, ExternalLink, Users, Building, Sparkles, Briefcase, Target, TrendingUp } from 'lucide-react';
import Navigation from '../../components/Navigation';

export default function JobsPage() {
  const [selectedJob, setSelectedJob] = useState(0);
  const [savedJobs, setSavedJobs] = useState<number[]>([]);
  const [activeFilter, setActiveFilter] = useState<'ideal' | 'good' | 'explore'>('ideal');

  const jobs = [
    {
      id: 1,
      company: "Google",
      logo: "🔍",
      title: "Software Engineer, Early Career, Campus",
      location: "Mountain View, CA",
      type: "On-site",
      salary: "$118K/yr - $170K/yr",
      posted: "2 days ago",
      applicants: "Over 100 people clicked apply",
      connections: 13,
      promoted: true,
      verified: true,
      matchScore: 92,
      category: 'ideal',
      description: `The application window will be open until at least October 17, 2025.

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
• Interest and ability to learn other coding languages as needed.`,
      requirements: [
        "Bachelor's degree in Computer Science or related field",
        "Programming experience in general purpose languages",
        "Interest in learning new technologies",
        "Strong problem-solving skills"
      ],
      benefits: ["401(k)", "Health Insurance", "Dental", "Vision", "Paid Time Off"],
      workLocations: ["Mountain View, CA", "Cambridge, MA", "Kirkland, WA", "Los Angeles, CA", "New York, NY", "Pittsburgh, PA", "San Bruno, CA", "Seattle, WA"]
    },
    {
      id: 2,
      company: "TikTok",
      logo: "🎵",
      title: "Frontend Engineer Graduate, Trust and Safety",
      location: "San Jose, CA",
      type: "Hybrid",
      salary: "$118.7K/yr - $187.2K/yr",
      posted: "1 day ago",
      applicants: "50+ people clicked apply",
      connections: 7,
      promoted: true,
      verified: true,
      matchScore: 78,
      category: 'good',
      description: `Join TikTok's Trust and Safety team as a Frontend Engineer Graduate. You'll work on building user-facing features that help keep our platform safe and secure.

Key responsibilities:
• Develop and maintain frontend applications using React, TypeScript, and modern web technologies
• Collaborate with cross-functional teams to deliver high-quality user experiences
• Implement responsive designs and ensure cross-browser compatibility
• Optimize application performance and user experience
• Participate in code reviews and maintain high code quality standards

Requirements:
• Bachelor's or Master's degree in Computer Science or related field
• Strong experience with React, JavaScript, TypeScript, HTML, CSS
• Experience with modern frontend build tools and workflows
• Understanding of web security best practices
• Excellent communication and collaboration skills`,
      requirements: [
        "Bachelor's or Master's degree in Computer Science",
        "Strong React, JavaScript, TypeScript experience",
        "Experience with modern frontend build tools",
        "Understanding of web security best practices"
      ],
      benefits: ["401(k)", "Vision", "Health Insurance", "Stock Options"],
      workLocations: ["San Jose, CA", "Seattle, WA", "New York, NY"]
    },
    {
      id: 3,
      company: "Pinterest",
      logo: "📌",
      title: "Software Engineer University Grad",
      location: "San Francisco, CA",
      type: "Hybrid",
      salary: "$120K/yr - $180K/yr",
      posted: "3 days ago",
      applicants: "75+ people clicked apply",
      connections: 54,
      promoted: true,
      verified: true,
      matchScore: 85,
      category: 'ideal',
      description: `Pinterest is looking for talented Software Engineers to join our team. You'll work on building scalable systems that power the Pinterest experience for millions of users worldwide.

What you'll do:
• Design and implement scalable backend systems using Python, Java, and Go
• Work with large-scale distributed systems and databases
• Collaborate with product managers, designers, and other engineers
• Participate in the full software development lifecycle
• Contribute to open source projects and technical blog posts

Requirements:
• Bachelor's degree in Computer Science or related field
• Strong programming skills in Python, Java, or Go
• Experience with distributed systems and databases
• Strong problem-solving and analytical skills
• Excellent communication skills`,
      requirements: [
        "Bachelor's degree in Computer Science",
        "Strong programming skills in Python, Java, or Go",
        "Experience with distributed systems",
        "Strong problem-solving skills"
      ],
      benefits: ["401(k)", "Health Insurance", "Dental", "Vision", "Stock Options", "Free Meals"],
      workLocations: ["San Francisco, CA", "New York, NY", "Seattle, WA"]
    },
    {
      id: 4,
      company: "ByteDance",
      logo: "🎬",
      title: "Frontend Software Engineer Graduate (Global E-commerce)",
      location: "Seattle, WA",
      type: "Hybrid",
      salary: "$112.7K/yr - $177.8K/yr",
      posted: "4 days ago",
      applicants: "30+ people clicked apply",
      connections: 2,
      promoted: true,
      verified: true,
      matchScore: 65,
      category: 'good',
      description: `Join ByteDance's Global E-commerce team as a Frontend Software Engineer. You'll work on building the next generation of e-commerce platforms that serve millions of users globally.

Key responsibilities:
• Develop responsive web applications using React, Vue.js, and modern JavaScript frameworks
• Implement user interfaces for e-commerce platforms
• Optimize application performance and user experience
• Collaborate with backend engineers to integrate APIs
• Ensure cross-browser compatibility and accessibility

Requirements:
• Bachelor's or Master's degree in Computer Science or related field
• Proficiency in React, Vue.js, JavaScript, TypeScript, HTML, CSS
• Experience with e-commerce platforms and payment systems
• Strong understanding of web performance optimization
• Experience with internationalization and localization`,
      requirements: [
        "Bachelor's or Master's degree in Computer Science",
        "Proficiency in React, Vue.js, JavaScript, TypeScript",
        "Experience with e-commerce platforms",
        "Strong understanding of web performance optimization"
      ],
      benefits: ["401(k)", "Vision", "Health Insurance", "Stock Options", "Relocation Assistance"],
      workLocations: ["Seattle, WA", "Los Angeles, CA", "New York, NY"]
    },
    {
      id: 5,
      company: "Nike",
      logo: "👟",
      title: "Software Engineering Undergraduate Internship",
      location: "Beaverton, OR",
      type: "On-site",
      salary: "$25/hr - $35/hr",
      posted: "1 week ago",
      applicants: "200+ people clicked apply",
      connections: 25,
      promoted: true,
      verified: true,
      matchScore: 45,
      category: 'explore',
      description: `Join Nike's Technology team for an exciting internship opportunity. You'll work on innovative projects that help athletes and sports enthusiasts around the world.

What you'll do:
• Work on real-world software development projects
• Collaborate with experienced engineers and product teams
• Learn about Nike's technology stack and development processes
• Participate in code reviews and technical discussions
• Present your work to the team and stakeholders

Requirements:
• Currently enrolled in a Bachelor's program in Computer Science or related field
• Basic programming experience in any language
• Strong interest in software development
• Good communication and teamwork skills
• Available for 12-week internship program`,
      requirements: [
        "Currently enrolled in Bachelor's program",
        "Basic programming experience",
        "Strong interest in software development",
        "Good communication and teamwork skills"
      ],
      benefits: ["Paid Internship", "Mentorship Program", "Networking Opportunities", "Potential Full-time Offer"],
      workLocations: ["Beaverton, OR", "New York, NY", "Los Angeles, CA"]
    }
  ];

  const handleSaveJob = (jobId: number) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
    } else {
      setSavedJobs([...savedJobs, jobId]);
    }
  };

  const handleLinkFitAI = () => {
    // Navigate to the resume selection page with the selected job data
    const selectedJobData = jobs[selectedJob];
    window.location.href = `/select-resume?job=${encodeURIComponent(JSON.stringify(selectedJobData))}`;
  };

  // Filter jobs based on active filter
  const filteredJobs = jobs.filter(job => {
    if (activeFilter === 'ideal') return job.category === 'ideal';
    if (activeFilter === 'good') return job.category === 'good';
    if (activeFilter === 'explore') return job.category === 'explore';
    return true;
  });

  // AI Analysis data for each job
  const getAIAnalysis = (job: any) => {
    const analysis = {
      skillsMatch: {
        score: job.matchScore,
        description: job.category === 'ideal' 
          ? "Your Java, Python, and data structures skills align perfectly with Google's requirements."
          : job.category === 'good'
          ? "Your technical skills show good alignment with the role requirements."
          : "Your skills show potential but may need some development for this role."
      },
      experienceMatch: {
        score: Math.max(85, job.matchScore - 5),
        description: job.category === 'ideal'
          ? "Your portfolio showcases strong software engineering experience that matches Google's needs."
          : job.category === 'good'
          ? "Your experience demonstrates relevant background for this position."
          : "Your experience shows potential but may need more relevant projects."
      },
      cultureFit: {
        score: Math.max(90, job.matchScore - 2),
        description: job.category === 'ideal'
          ? "Your collaborative approach and problem-solving mindset fit Google's culture perfectly."
          : job.category === 'good'
          ? "Your work style aligns well with the company's collaborative environment."
          : "Your approach shows potential for growth in this company's culture."
      }
    };
    return analysis;
  };

  const getMatchTag = (job: any) => {
    if (job.category === 'ideal') {
      return { text: 'Ideal Fit', color: 'bg-green-100 text-green-800', score: job.matchScore };
    } else if (job.category === 'good') {
      return { text: 'Good Fit', color: 'bg-blue-100 text-blue-800', score: job.matchScore };
    } else {
      return { text: 'Worth Exploring', color: 'bg-yellow-100 text-yellow-800', score: job.matchScore };
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Job Listings */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Top job picks for you</h2>
                <p className="text-sm text-gray-600 mt-1">Based on your profile, preferences, and activity like applies, searches, and saves</p>
                <p className="text-sm text-gray-500 mt-2">{filteredJobs.length} results</p>
              </div>

              {/* Filter Buttons */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex space-x-2">
                  <button
                    onClick={() => setActiveFilter('ideal')}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      activeFilter === 'ideal'
                        ? 'bg-green-100 text-green-800 border border-green-300'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Target className="w-3 h-3 inline mr-1" />
                    Ideal Fit
                  </button>
                  <button
                    onClick={() => setActiveFilter('good')}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      activeFilter === 'good'
                        ? 'bg-blue-100 text-blue-800 border border-blue-300'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <TrendingUp className="w-3 h-3 inline mr-1" />
                    Good Fit
                  </button>
                  <button
                    onClick={() => setActiveFilter('explore')}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      activeFilter === 'explore'
                        ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Briefcase className="w-3 h-3 inline mr-1" />
                    Worth Exploring
                  </button>
                </div>
              </div>
              
              <div className="divide-y divide-gray-200">
                {filteredJobs.map((job, index) => {
                  const matchTag = getMatchTag(job);
                  return (
                    <div
                    key={job.id}
                    onClick={() => setSelectedJob(jobs.indexOf(job))}
                    className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedJob === jobs.indexOf(job) ? 'bg-blue-50 border-r-4 border-blue-600' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-2xl">{job.logo}</span>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 text-sm">{job.title}</h3>
                            <p className="text-gray-600 text-sm">{job.company}</p>
                          </div>
                        </div>
                        
                        {/* Match Tag */}
                        <div className="mb-2">
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${matchTag.color}`}>
                            {matchTag.text} {matchTag.score}%
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-xs text-gray-500 mb-2">
                          <span className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {job.location}
                          </span>
                          <span>{job.type}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-green-600">{job.salary}</span>
                          <span className="text-xs text-gray-500">{job.posted}</span>
                        </div>
                        {job.promoted && (
                          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mt-2">
                            Promoted
                          </span>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSaveJob(job.id);
                        }}
                        className="text-gray-400 hover:text-blue-600 transition-colors"
                      >
                        <Bookmark className={`w-4 h-4 ${savedJobs.includes(job.id) ? 'fill-current text-blue-600' : ''}`} />
                      </button>
                    </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side - Job Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {jobs[selectedJob] && (
                <>
                  {/* Job Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-4xl">{jobs[selectedJob].logo}</span>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h1 className="text-xl font-semibold text-gray-900">{jobs[selectedJob].title}</h1>
                          {jobs[selectedJob].verified && (
                            <span className="text-green-600">✓</span>
                          )}
                        </div>
                        <p className="text-gray-600">{jobs[selectedJob].company}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-2">
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {jobs[selectedJob].location}
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {jobs[selectedJob].posted}
                          </span>
                          <span>{jobs[selectedJob].applicants}</span>
                        </div>
                        {jobs[selectedJob].promoted && (
                          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mt-2">
                            Promoted by hirer
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Key Details */}
                  <div className="flex items-center space-x-4 mt-4">
                    <button className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      <DollarSign className="w-4 h-4 inline mr-1" />
                      {jobs[selectedJob].salary}
                    </button>
                    <button className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                      {jobs[selectedJob].type}
                    </button>
                    <button className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                      Full-time
                    </button>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-4 mt-4">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition-colors flex items-center">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Apply
                    </button>
                    <button
                      onClick={() => handleSaveJob(jobs[selectedJob].id)}
                      className="bg-white border border-gray-300 text-gray-700 px-6 py-2 rounded-full font-medium hover:bg-gray-50 transition-colors flex items-center"
                    >
                      <Bookmark className={`w-4 h-4 mr-2 ${savedJobs.includes(jobs[selectedJob].id) ? 'fill-current text-blue-600' : ''}`} />
                      {savedJobs.includes(jobs[selectedJob].id) ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>

                {/* AI Match Analysis */}
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Match Analysis</h3>
                  <p className="text-sm text-gray-600 mb-6">Our algorithm evaluates your profile across three key dimensions.</p>
                  
                  {(() => {
                    const analysis = getAIAnalysis(jobs[selectedJob]);
                    return (
                      <div className="space-y-6">
                        {/* Skills Match */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Briefcase className="w-4 h-4 text-gray-600" />
                              <h4 className="font-semibold text-gray-900">Skills Match</h4>
                            </div>
                            <span className="text-gray-900 font-semibold">{analysis.skillsMatch.score}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                              style={{ width: `${analysis.skillsMatch.score}%` }}
                            />
                          </div>
                          <p className="text-sm text-gray-600">{analysis.skillsMatch.description}</p>
                        </div>

                        {/* Experience Match */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4 text-gray-600" />
                              <h4 className="font-semibold text-gray-900">Experience Match</h4>
                            </div>
                            <span className="text-gray-900 font-semibold">{analysis.experienceMatch.score}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                              style={{ width: `${analysis.experienceMatch.score}%` }}
                            />
                          </div>
                          <p className="text-sm text-gray-600">{analysis.experienceMatch.description}</p>
                        </div>

                        {/* Personality & Culture Fit */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Building className="w-4 h-4 text-gray-600" />
                              <h4 className="font-semibold text-gray-900">Personality & Culture Fit</h4>
                            </div>
                            <span className="text-gray-900 font-semibold">{analysis.cultureFit.score}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                              style={{ width: `${analysis.cultureFit.score}%` }}
                            />
                          </div>
                          <p className="text-sm text-gray-600">{analysis.cultureFit.description}</p>
                        </div>
                      </div>
                    );
                  })()}
                  
                  <div className="mt-6 flex items-center space-x-4">
                    <button
                      onClick={handleLinkFitAI}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      LinkFit AI
                    </button>
                    <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      Practice an interview
                    </button>
                  </div>
                </div>

                {/* People in Network */}
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">People you can reach out to</h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-medium">K</span>
                      </div>
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-medium">S</span>
                      </div>
                      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-medium">M</span>
                      </div>
                    </div>
                    <span className="text-sm text-gray-600">Kevin and others in your network</span>
                    <button className="text-blue-600 text-sm font-medium hover:underline">Show all</button>
                  </div>
                </div>

                {/* Job Description */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">About the job</h3>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {jobs[selectedJob].description}
                    </p>
                  </div>

                  {/* Requirements */}
                  <div className="mt-6">
                    <h4 className="text-md font-semibold text-gray-900 mb-3">Key Requirements</h4>
                    <ul className="space-y-2">
                      {jobs[selectedJob].requirements.map((req, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          <span className="text-gray-700">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div className="mt-6">
                    <h4 className="text-md font-semibold text-gray-900 mb-3">Benefits</h4>
                    <div className="flex flex-wrap gap-2">
                      {jobs[selectedJob].benefits.map((benefit, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Work Locations */}
                  <div className="mt-6">
                    <h4 className="text-md font-semibold text-gray-900 mb-3">Work Locations</h4>
                    <div className="flex flex-wrap gap-2">
                      {jobs[selectedJob].workLocations.map((location, index) => (
                        <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                          {location}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
