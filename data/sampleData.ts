// Sample data for GigShield prototype

export const userData = {
  name: "John Doe",
  email: "john.doe@gigshield.com",
  avatar: "https://ui-avatars.com/api/?name=John+Doe&background=4f46e5&color=fff",
  currentPremium: 45,
  coverageStatus: "Active",
  riskLevel: "Medium"
};

export const stats = {
  monthlyEarnings: 3245,
  earningsChange: 12.5,
  hoursThisMonth: 156,
  hoursChange: 8,
  activeClaims: 0,
  totalClaims: 2
};

export const gigActivity = [
  {
    id: 1,
    platform: "Uber",
    type: "ride",
    amount: 145.50,
    hours: 6,
    date: "2025-10-30",
    status: "completed"
  },
  {
    id: 2,
    platform: "Upwork",
    type: "freelance",
    amount: 850.00,
    hours: 12,
    date: "2025-10-29",
    status: "completed"
  },
  {
    id: 3,
    platform: "DoorDash",
    type: "delivery",
    amount: 92.30,
    hours: 4,
    date: "2025-10-28",
    status: "completed"
  },
  {
    id: 4,
    platform: "Uber",
    type: "ride",
    amount: 178.20,
    hours: 7,
    date: "2025-10-27",
    status: "completed"
  },
  {
    id: 5,
    platform: "Fiverr",
    type: "creative",
    amount: 300.00,
    hours: 8,
    date: "2025-10-26",
    status: "completed"
  }
];

export const earningsData = {
  week: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    earnings: [245, 320, 180, 290, 410, 380, 420],
    hours: [8, 10, 6, 9, 12, 11, 12]
  },
  month: {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    earnings: [1435, 1580, 1480, 1245],
    hours: [36, 42, 38, 40]
  },
  year: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    earnings: [2800, 3100, 3400, 3200, 3500, 3300, 3600, 3400, 3250, 3245, 0, 0],
    hours: [140, 152, 160, 148, 165, 158, 168, 162, 155, 156, 0, 0]
  }
};

export const riskFactors = {
  workHours: 65, // percentage
  location: 45,
  timeOfDay: 55,
  weather: 30,
  platform: 40
};

export const platformBreakdown = [
  { platform: 'Uber', percentage: 35, earnings: 1135, color: '#000000' },
  { platform: 'Upwork', percentage: 40, earnings: 1298, color: '#6FDA44' },
  { platform: 'DoorDash', percentage: 15, earnings: 487, color: '#FF3008' },
  { platform: 'Fiverr', percentage: 10, earnings: 325, color: '#1DBF73' }
];

export const claims = [
  {
    id: "CLM-2025-001",
    type: "Income Loss",
    date: "2025-10-15",
    amount: 450,
    status: "Approved",
    paidOut: 450,
    description: "Unable to work for 3 days due to illness"
  },
  {
    id: "CLM-2025-002",
    type: "Equipment Damage",
    date: "2025-09-22",
    amount: 280,
    status: "Processing",
    paidOut: 0,
    description: "Phone damaged during delivery"
  }
];

export const aiInsights = [
  {
    icon: "💡",
    title: "Peak Earnings Opportunity",
    description: "Your earnings are 25% higher on weekends. Consider increasing weekend hours.",
    type: "positive"
  },
  {
    icon: "⚠️",
    title: "Night Shift Risk",
    description: "Working after 10 PM increases accident risk by 35%. Consider additional coverage.",
    type: "warning"
  },
  {
    icon: "📊",
    title: "Income Stability",
    description: "Your income variance is 18% lower than average. Great job maintaining consistency!",
    type: "positive"
  },
  {
    icon: "🎯",
    title: "Optimization Suggestion",
    description: "Diversifying across 3+ platforms reduces income loss risk by 40%.",
    type: "info"
  }
];

export const coverageOptions = {
  injury: {
    name: "Injury Protection",
    basePrice: 15,
    description: "Covers medical expenses and recovery time"
  },
  income: {
    name: "Income Loss",
    basePrice: 20,
    description: "Protects against loss of earnings"
  },
  equipment: {
    name: "Equipment Damage",
    basePrice: 8,
    description: "Covers repair/replacement of work equipment"
  },
  liability: {
    name: "Liability Coverage",
    basePrice: 12,
    description: "Protection against third-party claims"
  }
};

export const platformRiskMultipliers = {
  uber: 1.2,
  upwork: 0.8,
  doordash: 1.3,
  fiverr: 0.7
};
