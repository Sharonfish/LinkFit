'use client';

interface MatchScoreProps {
  score: number;
}

export default function MatchScore({ score }: MatchScoreProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getScoreText = (score: number) => {
    if (score >= 90) return 'Perfect Match';
    if (score >= 80) return 'High Match';
    if (score >= 70) return 'Good Match';
    if (score >= 60) return 'Basic Match';
    return 'Needs Improvement';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Match Score</h3>
      
      <div className="text-center">
        <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full ${getScoreBgColor(score)} mb-4`}>
          <span className={`text-4xl font-bold ${getScoreColor(score)}`}>
            {score}
          </span>
        </div>
        
        <div className="space-y-2">
          <p className={`text-lg font-semibold ${getScoreColor(score)}`}>
            {getScoreText(score)}
          </p>
          <p className="text-sm text-gray-600">
            Based on skills match, experience relevance and keyword analysis
          </p>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Match Rate</span>
          <span>{score}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-500 ${
              score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${score}%` }}
          ></div>
        </div>
      </div>

      <div className="mt-4 text-xs text-gray-500">
        <p>Scoring Criteria:</p>
        <ul className="mt-1 space-y-1">
          <li>• 90-100: Perfect Match</li>
          <li>• 80-89: High Match</li>
          <li>• 70-79: Good Match</li>
          <li>• 60-69: Basic Match</li>
          <li>• Below 60: Needs Improvement</li>
        </ul>
      </div>
    </div>
  );
}
