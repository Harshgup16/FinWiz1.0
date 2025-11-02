"use client";

interface Activity {
  id: number;
  platform: string;
  type: string;
  amount: number;
  hours: number;
  date: string;
  status: string;
}

interface ActivityListProps {
  activities: Activity[];
}

export default function ActivityList({ activities }: ActivityListProps) {
  const platformIcons: Record<string, string> = {
    Uber: "fa-car",
    Upwork: "fa-laptop",
    DoorDash: "fa-utensils",
    Fiverr: "fa-pen-fancy",
  };

  const platformColors: Record<string, string> = {
    Uber: "bg-black",
    Upwork: "bg-green-500",
    DoorDash: "bg-red-500",
    Fiverr: "bg-green-600",
  };

  return (
    <div className="space-y-3">
      {activities.map((activity) => (
        <div
          key={activity.id}
          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center space-x-3">
            <div className={`${platformColors[activity.platform]} p-2 rounded-lg`}>
              <i className={`fas ${platformIcons[activity.platform]} text-white`}></i>
            </div>
            <div>
              <p className="font-semibold text-gray-900">{activity.platform}</p>
              <p className="text-sm text-gray-600">
                {activity.hours} hrs • {activity.type}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-green-600">${activity.amount.toFixed(2)}</p>
            <p className="text-xs text-gray-500">{new Date(activity.date).toLocaleDateString()}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
