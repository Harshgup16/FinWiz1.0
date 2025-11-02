"use client";

interface StatsCardProps {
  icon: string;
  iconColor: string;
  title: string;
  value: string;
  trend: string;
  trendType: "up" | "down" | "neutral";
}

export default function StatsCard({
  icon,
  iconColor,
  title,
  value,
  trend,
  trendType,
}: StatsCardProps) {
  const trendColors = {
    up: "text-green-600",
    down: "text-red-600",
    neutral: "text-gray-600",
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start space-x-4">
        <div className={`${iconColor} p-3 rounded-lg`}>
          <i className={`fas ${icon} text-white text-xl`}></i>
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
          <p className="text-sm text-gray-600 mt-1">{title}</p>
          <span className={`text-xs ${trendColors[trendType]} mt-2 block`}>
            {trend}
          </span>
        </div>
      </div>
    </div>
  );
}
