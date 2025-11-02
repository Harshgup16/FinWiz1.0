"use client";

import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";
import { platformBreakdown, riskFactors, earningsData, aiInsights } from "@/data/sampleData";

Chart.register(...registerables);

export default function Analytics() {
  const incomeChartRef = useRef<HTMLCanvasElement>(null);
  const riskChartRef = useRef<HTMLCanvasElement>(null);
  const hoursChartRef = useRef<HTMLCanvasElement>(null);
  const platformChartRef = useRef<HTMLCanvasElement>(null);
  
  // Store chart instances
  const incomeChartInstance = useRef<Chart | null>(null);
  const riskChartInstance = useRef<Chart | null>(null);
  const hoursChartInstance = useRef<Chart | null>(null);
  const platformChartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    // Income Distribution Chart
    if (incomeChartRef.current) {
      const ctx = incomeChartRef.current.getContext("2d");
      if (ctx) {
        // Destroy existing chart if it exists
        if (incomeChartInstance.current) {
          incomeChartInstance.current.destroy();
        }
        
        incomeChartInstance.current = new Chart(ctx, {
          type: "bar",
          data: {
            labels: platformBreakdown.map(p => p.platform),
            datasets: [{
              label: "Earnings ($)",
              data: platformBreakdown.map(p => p.earnings),
              backgroundColor: ["#4f46e5", "#10b981", "#f59e0b", "#8b5cf6"],
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
          },
        });
      }
    }

    // Risk Factors Chart
    if (riskChartRef.current) {
      const ctx = riskChartRef.current.getContext("2d");
      if (ctx) {
        // Destroy existing chart if it exists
        if (riskChartInstance.current) {
          riskChartInstance.current.destroy();
        }
        
        riskChartInstance.current = new Chart(ctx, {
          type: "radar",
          data: {
            labels: Object.keys(riskFactors).map(k => k.replace(/([A-Z])/g, ' $1').trim()),
            datasets: [{
              label: "Risk Score",
              data: Object.values(riskFactors),
              backgroundColor: "rgba(79, 70, 229, 0.2)",
              borderColor: "#4f46e5",
              pointBackgroundColor: "#4f46e5",
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
          },
        });
      }
    }

    // Work Hours Chart
    if (hoursChartRef.current) {
      const ctx = hoursChartRef.current.getContext("2d");
      if (ctx) {
        // Destroy existing chart if it exists
        if (hoursChartInstance.current) {
          hoursChartInstance.current.destroy();
        }
        
        hoursChartInstance.current = new Chart(ctx, {
          type: "line",
          data: {
            labels: earningsData.week.labels,
            datasets: [{
              label: "Hours Worked",
              data: earningsData.week.hours,
              borderColor: "#10b981",
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              fill: true,
              tension: 0.4,
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
          },
        });
      }
    }

    // Platform Breakdown Chart
    if (platformChartRef.current) {
      const ctx = platformChartRef.current.getContext("2d");
      if (ctx) {
        // Destroy existing chart if it exists
        if (platformChartInstance.current) {
          platformChartInstance.current.destroy();
        }
        
        platformChartInstance.current = new Chart(ctx, {
          type: "doughnut",
          data: {
            labels: platformBreakdown.map(p => p.platform),
            datasets: [{
              data: platformBreakdown.map(p => p.percentage),
              backgroundColor: ["#4f46e5", "#10b981", "#f59e0b", "#8b5cf6"],
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
          },
        });
      }
    }
    
    // Cleanup function to destroy all charts when component unmounts
    return () => {
      if (incomeChartInstance.current) {
        incomeChartInstance.current.destroy();
      }
      if (riskChartInstance.current) {
        riskChartInstance.current.destroy();
      }
      if (hoursChartInstance.current) {
        hoursChartInstance.current.destroy();
      }
      if (platformChartInstance.current) {
        platformChartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Analytics & Insights</h1>
        <p className="text-gray-600 mt-1">Understand your gig patterns and risks</p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Income Distribution</h2>
          <div className="h-64">
            <canvas ref={incomeChartRef}></canvas>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Risk Factors</h2>
          <div className="h-64">
            <canvas ref={riskChartRef}></canvas>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Work Hours by Day</h2>
          <div className="h-64">
            <canvas ref={hoursChartRef}></canvas>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Platform Breakdown</h2>
          <div className="h-64">
            <canvas ref={platformChartRef}></canvas>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-2 mb-6">
          <i className="fas fa-lightbulb text-yellow-500 text-2xl"></i>
          <h2 className="text-xl font-bold text-gray-900">AI-Powered Insights</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aiInsights.map((insight, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border-l-4 ${
                insight.type === "positive"
                  ? "bg-green-50 border-green-500"
                  : insight.type === "warning"
                  ? "bg-yellow-50 border-yellow-500"
                  : "bg-blue-50 border-blue-500"
              }`}
            >
              <div className="flex items-start space-x-3">
                <span className="text-2xl">{insight.icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{insight.title}</h3>
                  <p className="text-sm text-gray-700">{insight.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
          <i className="fas fa-chart-line text-3xl mb-3 opacity-80"></i>
          <h3 className="text-2xl font-bold">$3,245</h3>
          <p className="text-primary-100">Average Monthly Income</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-lg shadow-md p-6 text-white">
          <i className="fas fa-clock text-3xl mb-3 opacity-80"></i>
          <h3 className="text-2xl font-bold">156 hrs</h3>
          <p className="text-green-100">Monthly Work Hours</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg shadow-md p-6 text-white">
          <i className="fas fa-percentage text-3xl mb-3 opacity-80"></i>
          <h3 className="text-2xl font-bold">18%</h3>
          <p className="text-yellow-100">Income Variance</p>
        </div>
      </div>
    </div>
  );
}
