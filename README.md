# GigShield - Smart Insurance for Gig Workers

A Next.js fintech web application providing dynamic micro-insurance for gig economy workers, powered by AI risk assessment and sample data (no database required).

## 🚀 Features

- **Dashboard**: Real-time overview of earnings, coverage status, and AI-powered risk assessment
- **Dynamic Coverage Calculator**: Personalized insurance premiums based on work hours, platform, and risk factors
- **Claims Management**: Quick claim submission and tracking system
- **Analytics & Insights**: Interactive charts showing income distribution, work patterns, and AI-generated insights
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Chart.js
- **Icons**: Font Awesome
- **Data**: Sample data (no database connection)

## 📦 Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd d:\Hackathon\finwiz
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit:
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
finwiz/
├── app/
│   ├── layout.tsx          # Root layout with global styles
│   ├── page.tsx             # Main page with tab navigation
│   └── globals.css          # Global CSS with Tailwind
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   ├── Dashboard.tsx        # Dashboard view
│   ├── StatsCard.tsx        # Reusable stats card
│   ├── ActivityList.tsx     # Gig activity list
│   ├── RiskAssessment.tsx   # AI risk gauge
│   ├── EarningsChart.tsx    # Earnings trend chart
│   ├── Coverage.tsx         # Coverage calculator
│   ├── Claims.tsx           # Claims submission & history
│   └── Analytics.tsx        # Analytics dashboard
├── data/
│   └── sampleData.ts        # All sample data
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🎨 Key Components

### Dashboard
- Monthly earnings and work hours statistics
- Real-time gig activity feed from multiple platforms (Uber, Upwork, DoorDash, Fiverr)
- AI-powered risk assessment with visual gauge
- Interactive earnings chart with week/month/year views

### Coverage Calculator
- Dynamic premium calculation based on:
  - Weekly work hours (10-80 hours)
  - Primary gig platform (affects risk multiplier)
  - Selected coverage types (injury, income loss, equipment, liability)
- Real-time premium updates

### Claims
- Easy claim submission form
- Claims history with status tracking
- Visual status indicators (Approved, Processing, Rejected)

### Analytics
- Income distribution by platform
- Risk factors radar chart
- Work hours trend analysis
- Platform breakdown donut chart
- AI-generated insights and recommendations

## 📊 Sample Data

The app uses comprehensive sample data including:
- User profile and stats
- 5 recent gig activities
- Earnings data (week/month/year)
- Risk factors and platform breakdown
- Claims history
- AI-generated insights

All data is stored in `data/sampleData.ts` - no database required!

## 🎯 Use Cases

- **Gig Workers**: View consolidated earnings, assess risks, manage coverage
- **Hackathon Demo**: Showcase fintech innovation with AI and dynamic pricing
- **Prototype**: Test UX/UI before backend integration

## 🔧 Customization

### Modify Sample Data
Edit `data/sampleData.ts` to change user info, activities, or insights.

### Adjust Styling
Tailwind config is in `tailwind.config.ts`. Primary color is set to indigo-600.

### Add New Features
Create new components in `/components` and import them in `app/page.tsx`.

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Build for Production
```bash
npm run build
npm start
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎓 Hackathon Features

- ✅ No database setup required
- ✅ Fully functional UI with sample data
- ✅ AI risk prediction (simulated)
- ✅ Dynamic insurance premium calculation
- ✅ Interactive charts and visualizations
- ✅ Responsive design
- ✅ Clean, maintainable code

## 📄 License

This project is for hackathon/educational purposes.

## 👨‍💻 Author

Created for the Fintech Hackathon - GigShield Project

---

**Note**: This is a prototype using sample data. For production use, integrate with a real database and backend API.
