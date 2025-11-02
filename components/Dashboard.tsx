"use client";

import { stats, gigActivity, userData } from "@/data/sampleData";
import StatsCard from "./StatsCard";
import ActivityList from "./ActivityList";
import RiskAssessment from "./RiskAssessment";
import EarningsChart from "./EarningsChart";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome Back, {userData.name.split(' ')[0]}!
        </h1>
        <p className="text-gray-600 mt-1">Your personalized insurance dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          icon="fa-wallet"
          iconColor="bg-primary-600"
          title="Monthly Earnings"
          value={`$${stats.monthlyEarnings.toLocaleString()}`}
          trend={`+${stats.earningsChange}% from last month`}
          trendType="up"
        />
        <StatsCard
          icon="fa-shield-alt"
          iconColor="bg-green-500"
          title="Coverage Status"
          value={userData.coverageStatus}
          trend={`Premium: $${userData.currentPremium}/month`}
          trendType="neutral"
        />
        <StatsCard
          icon="fa-exclamation-triangle"
          iconColor="bg-yellow-500"
          title="Risk Level"
          value={userData.riskLevel}
          trend="Based on AI analysis"
          trendType="neutral"
        />
        <StatsCard
          icon="fa-clock"
          iconColor="bg-purple-600"
          title="Hours This Month"
          value={`${stats.hoursThisMonth} hrs`}
          trend={`+${stats.hoursChange} hrs from average`}
          trendType="up"
        />
      </div>

      {/* Recent Activity & Risk Score */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Recent Gig Activity</h2>
            <button className="text-primary-600 hover:text-primary-700">
              <i className="fas fa-sync-alt"></i>
            </button>
          </div>
          <ActivityList activities={gigActivity.slice(0, 5)} />
        </div>

        <RiskAssessment />
      </div>

      {/* Earnings Chart */}
      <EarningsChart />
    </div>
  );
}
