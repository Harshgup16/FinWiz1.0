# 🎨 GigShield - Visual Component Guide

## 📱 Application Layout

```
┌─────────────────────────────────────────────────────────────┐
│  🛡️ GigShield    [Dashboard] [Coverage] [Claims] [Analytics]│ ← Navbar
│                                                     👤 John   │
└─────────────────────────────────────────────────────────────┘
│                                                               │
│  MAIN CONTENT AREA (changes based on selected tab)           │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

## 1️⃣ Dashboard Tab

### Top Section - Welcome Header
```
Welcome Back, John!
Your personalized insurance dashboard
```

### Stats Cards Grid (4 cards)
```
┌───────────────┐ ┌───────────────┐ ┌───────────────┐ ┌───────────────┐
│ 💰 Wallet     │ │ 🛡️ Shield     │ │ ⚠️ Warning    │ │ 🕐 Clock      │
│               │ │               │ │               │ │               │
│   $3,245      │ │    Active     │ │   Medium      │ │  156 hrs      │
│ Monthly       │ │ Coverage      │ │ Risk Level    │ │ This Month    │
│ Earnings      │ │ Status        │ │               │ │               │
│ +12.5% ↑      │ │ Premium: $45  │ │ AI analysis   │ │ +8 hrs ↑      │
└───────────────┘ └───────────────┘ └───────────────┘ └───────────────┘
```

### Two Column Section
```
┌─────────────────────────────┐  ┌──────────────────────────┐
│ Recent Gig Activity      🔄 │  │ AI Risk Assessment    🧠 │
│                             │  │                          │
│ 🚗 Uber                     │  │       ┌────────┐         │
│    $145.50  |  Oct 30      │  │       │  65%   │         │
│                             │  │       │ Medium │         │
│ 💼 Upwork                   │  │       │  Risk  │         │
│    $850.00  |  Oct 29      │  │       └────────┘         │
│                             │  │                          │
│ 🍔 DoorDash                 │  │ Risk Factors:            │
│    $92.30   |  Oct 28      │  │ ████████░░ Work Hours    │
│                             │  │ █████░░░░░ Location      │
│ [More activities...]        │  │ ██████░░░░ Time of Day   │
└─────────────────────────────┘  └──────────────────────────┘
```

### Earnings Chart
```
┌────────────────────────────────────────────────────────────┐
│ Earnings & Coverage Trend           [Week] [Month] [Year]  │
│                                                              │
│  $500 │     ╱╲                                              │
│       │    ╱  ╲      ╱╲                                     │
│  $400 │   ╱    ╲    ╱  ╲    ╱╲                             │
│       │  ╱      ╲  ╱    ╲  ╱  ╲                            │
│  $300 │ ╱        ╲╱      ╲╱    ╲                           │
│       │                                                      │
│       └──────────────────────────────────────               │
│         Mon  Tue  Wed  Thu  Fri  Sat  Sun                   │
└────────────────────────────────────────────────────────────┘
```

## 2️⃣ Coverage Tab

### Dynamic Coverage Calculator
```
┌─────────────────────────────┐  ┌──────────────────────────┐
│ Customize Your Coverage     │  │ Your Personalized Quote  │
│                             │  │                          │
│ Weekly Work Hours: 40 hrs  │  │        $45               │
│ ◄═════════○═════════►       │  │       /month             │
│                             │  │                          │
│ Primary Gig Platform:       │  │ Coverage Breakdown:      │
│ [Uber/Lyft ▼]               │  │ • Injury Protection $15  │
│                             │  │ • Income Loss      $20   │
│ Coverage Types:             │  │                          │
│ ☑ Injury Protection         │  │ [✓ Activate Coverage]    │
│   Medical expenses & time   │  │                          │
│   $15/month                 │  │ ℹ️ Premium calculated    │
│                             │  │   based on your hours,   │
│ ☑ Income Loss               │  │   platform, and coverage │
│   Protects earnings         │  │                          │
│   $20/month                 │  └──────────────────────────┘
│                             │
│ ☐ Equipment Damage          │
│   Repair/replacement        │
│   $8/month                  │
│                             │
│ [🧮 Calculate Premium]      │
└─────────────────────────────┘
```

## 3️⃣ Claims Tab

### Claims Interface
```
┌─────────────────────────────┐  ┌──────────────────────────┐
│ New Claim Submission        │  │ Recent Claims            │
│                             │  │                          │
│ Claim Type:                 │  │ ┌────────────────────┐  │
│ [Select type... ▼]          │  │ │ Income Loss        │  │
│                             │  │ │ ID: CLM-2025-001   │  │
│ Incident Date:              │  │ │ [Approved]         │  │
│ [📅 Select date]            │  │ │                    │  │
│                             │  │ │ Unable to work     │  │
│ Description:                │  │ │ for 3 days...      │  │
│ ┌─────────────────────────┐ │  │ │                    │  │
│ │ Describe what happened  │ │  │ │ Filed: Oct 15      │  │
│ │                         │ │  │ │ Amount: $450       │  │
│ └─────────────────────────┘ │  │ │ ✓ Paid: $450       │  │
│                             │  │ └────────────────────┘  │
│ Estimated Loss Amount:      │  │                          │
│ $[___________]              │  │ ┌────────────────────┐  │
│                             │  │ │ Equipment Damage   │  │
│ Upload Documents:           │  │ │ ID: CLM-2025-002   │  │
│ ┌─────────────────────────┐ │  │ │ [Processing]       │  │
│ │  ☁️ Drag & drop files   │ │  │ │                    │  │
│ │  or click to browse     │ │  │ │ Phone damaged...   │  │
│ └─────────────────────────┘ │  │ │                    │  │
│                             │  │ │ Filed: Sep 22      │  │
│ [✉️ Submit Claim]           │  │ │ Amount: $280       │  │
└─────────────────────────────┘  │ └────────────────────┘  │
                                  └──────────────────────────┘
```

## 4️⃣ Analytics Tab

### Charts Grid
```
┌──────────────────────────┐  ┌──────────────────────────┐
│ Income Distribution      │  │ Risk Factors             │
│                          │  │                          │
│  $1500│ ███              │  │      Work Hours          │
│       │ ███  ███         │  │  Location   ╱─╲  Time    │
│  $1000│ ███  ███  ██     │  │           ╱     ╲        │
│       │ ███  ███  ██  █  │  │      ───○─────────○───   │
│   $500│ ███  ███  ██  █  │  │           ╲     ╱        │
│       └──────────────────  │  │             ╲─╱          │
│       Uber Up DD Fiv     │  │      Platform Weather    │
└──────────────────────────┘  └──────────────────────────┘

┌──────────────────────────┐  ┌──────────────────────────┐
│ Work Hours by Day        │  │ Platform Breakdown       │
│                          │  │                          │
│  15hr│      ╱╲           │  │        🍩 Donut Chart    │
│      │     ╱  ╲   ╱╲     │  │                          │
│  10hr│  ╱╲╱    ╲ ╱  ╲    │  │    ┌─────────────┐      │
│      │ ╱        ╲    ╲   │  │    │ Uber   35%  │      │
│   5hr│╱               ╲  │  │    │ Upwork 40%  │      │
│      └──────────────────  │  │    │ DoorDash15% │      │
│      Mon Tue Wed Thu...  │  │    │ Fiverr 10%  │      │
└──────────────────────────┘  └──────────────────────────┘
```

### AI-Powered Insights
```
┌────────────────────────────────────────────────────────────┐
│ 💡 AI-Powered Insights                                     │
├────────────────────────────────────────────────────────────┤
│ ┌──────────────────────┐  ┌──────────────────────────┐    │
│ │ 💡 Peak Earnings     │  │ ⚠️ Night Shift Risk      │    │
│ │ Your earnings 25%    │  │ Working after 10 PM     │    │
│ │ higher on weekends   │  │ increases accident risk │    │
│ └──────────────────────┘  └──────────────────────────┘    │
│ ┌──────────────────────┐  ┌──────────────────────────┐    │
│ │ 📊 Income Stability  │  │ 🎯 Optimization         │    │
│ │ Income variance 18%  │  │ Diversifying across 3+  │    │
│ │ lower than average   │  │ platforms reduces risk  │    │
│ └──────────────────────┘  └──────────────────────────┘    │
└────────────────────────────────────────────────────────────┘
```

### Summary Stats
```
┌────────────────┐ ┌────────────────┐ ┌────────────────┐
│ 📈 $3,245      │ │ 🕐 156 hrs     │ │ 📊 18%         │
│ Average        │ │ Monthly Work   │ │ Income         │
│ Monthly Income │ │ Hours          │ │ Variance       │
└────────────────┘ └────────────────┘ └────────────────┘
```

## 🎨 Color Scheme

- **Primary**: Indigo (#4f46e5) - Main brand color
- **Success**: Green (#10b981) - Positive trends, approvals
- **Warning**: Yellow (#f59e0b) - Medium risk, alerts
- **Danger**: Red (#ef4444) - High risk, rejections
- **Info**: Blue (#3b82f6) - Information, tips

## 📱 Responsive Design

- **Desktop**: 4-column grid for stats, 2-column for content
- **Tablet**: 2-column grid, stacked sections
- **Mobile**: Single column, touch-optimized

## ✨ Interactions

- Hover effects on cards (shadow lift)
- Active tab highlighting (indigo background)
- Range slider for work hours
- Checkbox selections for coverage types
- Form submissions with success messages
- Chart interactions (hover tooltips)
- Button click effects

---

**All components are fully functional with sample data!** 🚀
