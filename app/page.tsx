"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Dashboard from "@/components/Dashboard";
import Coverage from "@/components/Coverage";
import Claims from "@/components/Claims";
import Analytics from "@/components/Analytics";

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "coverage" && <Coverage />}
        {activeTab === "claims" && <Claims />}
        {activeTab === "analytics" && <Analytics />}
      </main>

      {/* Toast notification will be added later */}
    </div>
  );
}
