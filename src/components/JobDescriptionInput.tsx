'use client';

interface JobDescriptionInputProps {
  jobDescription: string;
  setJobDescription: (description: string) => void;
}

export default function JobDescriptionInput({ jobDescription, setJobDescription }: JobDescriptionInputProps) {
  const loadExampleJob = () => {
    const exampleJob = `Position: Senior Frontend Developer

Company: TechGiant Inc.

Job Description:
We are seeking an experienced Frontend Developer to join our core product team. You will be responsible for developing high-quality user interfaces, optimizing user experience, and working closely with cross-functional teams.

Key Responsibilities:
• Develop user interfaces using modern frontend frameworks like React, Vue.js, or Angular
• Write high-quality, maintainable JavaScript/TypeScript code
• Collaborate with designers and product managers to transform designs into interactive interfaces
• Optimize application performance to ensure fast loading and smooth user experience
• Participate in code reviews to maintain code quality standards
• Collaborate with backend developers to integrate APIs and microservices
• Use Git for version control and participate in agile development processes

Requirements:
• Bachelor's degree in Computer Science or related field
• 3-5 years of frontend development experience
• Proficiency in JavaScript, TypeScript, HTML5, CSS3
• Mastery of at least one modern frontend framework (React, Vue.js, Angular)
• Familiarity with Node.js, Express backend technologies
• Experience with responsive design and mobile development
• Knowledge of build tools like Webpack, Vite
• Familiarity with Git version control
• Strong communication skills and team collaboration abilities
• Experience with large-scale project development preferred

Bonus Points:
• Experience with micro-frontend architecture
• Familiarity with Docker, Kubernetes containerization technologies
• Open source project contributions
• Full-stack development capabilities

We Offer:
• Competitive salary package
• Comprehensive benefits
• Excellent career development opportunities
• Technical training and growth opportunities`;

    setJobDescription(exampleJob);
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Description</h3>
      
      <div className="space-y-4">
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste job description including position requirements, skills, responsibilities, etc..."
          className="w-full h-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
        />
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">
            {jobDescription.length} characters
          </span>
          <button
            onClick={loadExampleJob}
            className="text-sm text-blue-600 hover:text-blue-500 font-medium"
          >
            Use example job
          </button>
        </div>
      </div>
    </div>
  );
}
