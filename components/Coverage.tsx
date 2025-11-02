"use client";

import { useState } from "react";
import { coverageOptions, platformRiskMultipliers } from "@/data/sampleData";

export default function Coverage() {
  const [workHours, setWorkHours] = useState(40);
  const [platform, setPlatform] = useState("uber");
  const [selectedCoverage, setSelectedCoverage] = useState(["injury", "income"]);
  const [premium, setPremium] = useState(45);

  const calculatePremium = () => {
    let total = 0;
    selectedCoverage.forEach((type) => {
      total += coverageOptions[type as keyof typeof coverageOptions].basePrice;
    });

    // Apply multipliers
    const hourMultiplier = workHours / 40;
    const platformMultiplier = platformRiskMultipliers[platform as keyof typeof platformRiskMultipliers];
    
    total = total * hourMultiplier * platformMultiplier;
    setPremium(Math.round(total));
  };

  const toggleCoverage = (type: string) => {
    setSelectedCoverage((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dynamic Coverage Calculator</h1>
        <p className="text-gray-600 mt-1">Adjust your insurance based on your gig patterns</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customize Coverage Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Customize Your Coverage</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Weekly Work Hours: {workHours} hours
              </label>
              <input
                type="range"
                min="10"
                max="80"
                step="5"
                value={workHours}
                onChange={(e) => setWorkHours(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Gig Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              >
                <option value="uber">Uber/Lyft</option>
                <option value="upwork">Upwork/Freelance</option>
                <option value="doordash">DoorDash/Delivery</option>
                <option value="fiverr">Fiverr/Creative</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Coverage Types
              </label>
              <div className="space-y-3">
                {Object.entries(coverageOptions).map(([key, option]) => (
                  <label
                    key={key}
                    className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCoverage.includes(key)}
                      onChange={() => toggleCoverage(key)}
                      className="mt-1 w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{option.name}</div>
                      <div className="text-sm text-gray-600">{option.description}</div>
                      <div className="text-sm text-primary-600 font-semibold mt-1">
                        ${option.basePrice}/month
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={calculatePremium}
              className="w-full px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              <i className="fas fa-calculator mr-2"></i>
              Calculate Premium
            </button>
          </div>
        </div>

        {/* Premium Quote */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Your Personalized Quote</h2>
          
          <div className="text-center py-8 bg-gradient-to-br from-primary-50 to-purple-50 rounded-lg mb-6">
            <div className="text-5xl font-bold text-primary-600">${premium}</div>
            <div className="text-gray-600 mt-2">per month</div>
          </div>

          <div className="space-y-4 mb-6">
            <h3 className="font-semibold text-gray-900">Coverage Breakdown:</h3>
            {selectedCoverage.length > 0 ? (
              selectedCoverage.map((type) => {
                const option = coverageOptions[type as keyof typeof coverageOptions];
                return (
                  <div key={type} className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-700">{option.name}</span>
                    <span className="font-semibold text-gray-900">${option.basePrice}</span>
                  </div>
                );
              })
            ) : (
              <p className="text-gray-500 text-center py-4">No coverage selected</p>
            )}
          </div>

          <button className="w-full px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors">
            <i className="fas fa-check-circle mr-2"></i>
            Activate Coverage
          </button>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-start space-x-2">
              <i className="fas fa-info-circle text-blue-600 mt-1"></i>
              <p className="text-sm text-blue-900">
                Your premium is dynamically calculated based on your work hours, platform, and selected coverage types.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
