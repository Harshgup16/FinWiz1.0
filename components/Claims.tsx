"use client";

import { useState } from "react";
import { claims } from "@/data/sampleData";

export default function Claims() {
  const [claimType, setClaimType] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800";
      case "Processing":
        return "bg-yellow-100 text-yellow-800";
      case "Rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">File a Claim</h1>
        <p className="text-gray-600 mt-1">Quick and transparent claim processing</p>
      </div>

      {showSuccess && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3">
          <i className="fas fa-check-circle text-green-600 text-2xl"></i>
          <div>
            <h3 className="font-semibold text-green-900">Claim Submitted Successfully!</h3>
            <p className="text-sm text-green-700">Your claim is being processed. Reference ID: CLM-2025-003</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Claim Submission Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">New Claim Submission</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Claim Type *
              </label>
              <select
                value={claimType}
                onChange={(e) => setClaimType(e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              >
                <option value="">Select claim type...</option>
                <option value="injury">Injury/Accident</option>
                <option value="income">Income Loss</option>
                <option value="equipment">Equipment Damage</option>
                <option value="liability">Liability Claim</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Incident Date *
              </label>
              <input
                type="date"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                rows={4}
                required
                placeholder="Describe what happened..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estimated Loss Amount *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-2.5 text-gray-500">$</span>
                <input
                  type="number"
                  required
                  placeholder="0.00"
                  className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Documents
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors cursor-pointer">
                <i className="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-2"></i>
                <p className="text-sm text-gray-600 mb-1">Drag & drop files or click to browse</p>
                <p className="text-xs text-gray-500">PDF, JPG, PNG up to 10MB</p>
                <input type="file" multiple accept="image/*,.pdf" className="hidden" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              <i className="fas fa-paper-plane mr-2"></i>
              Submit Claim
            </button>
          </form>
        </div>

        {/* Recent Claims */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Claims</h2>
          
          <div className="space-y-4">
            {claims.map((claim) => (
              <div key={claim.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary-500 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{claim.type}</h3>
                    <p className="text-sm text-gray-600">ID: {claim.id}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(claim.status)}`}>
                    {claim.status}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{claim.description}</p>
                
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <span className="text-gray-500">Filed:</span>
                    <span className="ml-2 font-medium">{new Date(claim.date).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Amount:</span>
                    <span className="ml-2 font-bold text-primary-600">${claim.amount}</span>
                  </div>
                </div>
                
                {claim.status === "Approved" && claim.paidOut > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="flex items-center text-green-600">
                      <i className="fas fa-check-circle mr-2"></i>
                      <span className="text-sm font-semibold">Paid Out: ${claim.paidOut}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-start space-x-2">
              <i className="fas fa-info-circle text-blue-600 mt-1"></i>
              <div>
                <p className="text-sm text-blue-900 font-semibold mb-1">Claims Processing</p>
                <p className="text-sm text-blue-800">
                  Most claims are processed within 24-48 hours. You'll receive updates via email and SMS.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
