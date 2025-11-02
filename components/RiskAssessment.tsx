"use client";

import { useState } from "react";
import { riskFactors } from "@/data/sampleData";

export default function RiskAssessment() {
  const [riskScore, setRiskScore] = useState(65);

  const calculateRisk = () => {
    const factors = Object.values(riskFactors);
    const avg = factors.reduce((a, b) => a + b, 0) / factors.length;
    setRiskScore(Math.round(avg));
  };

  const getRiskLevel = (score: number) => {
    if (score < 40) return { level: "Low", color: "text-green-600", bg: "bg-green-100" };
    if (score < 70) return { level: "Medium", color: "text-yellow-600", bg: "bg-yellow-100" };
    return { level: "High", color: "text-red-600", bg: "bg-red-100" };
  };

  const risk = getRiskLevel(riskScore);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">AI Risk Assessment</h2>
        <button
          onClick={calculateRisk}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <i className="fas fa-brain mr-2"></i>
          Recalculate
        </button>
      </div>

      <div className="text-center py-8">
        <div className="relative inline-block">
          <svg className="w-48 h-48" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="20"
            />
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke={risk.color.replace('text-', '#')}
              strokeWidth="20"
              strokeDasharray={`${(riskScore / 100) * 502} 502`}
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-gray-900">{riskScore}%</span>
            <span className={`text-sm font-semibold ${risk.color}`}>{risk.level} Risk</span>
          </div>
        </div>
      </div>

      <div className="space-y-3 mt-6">
        <h3 className="font-semibold text-gray-900 mb-3">Risk Factors:</h3>
        {Object.entries(riskFactors).map(([key, value]) => (
          <div key={key}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
              <span className="font-semibold">{value}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full"
                style={{ width: `${value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
