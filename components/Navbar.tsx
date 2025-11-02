"use client";

import { userData } from "@/data/sampleData";
import Image from "next/image";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "fa-chart-line" },
    { id: "coverage", label: "Coverage", icon: "fa-shield-alt" },
    { id: "claims", label: "Claims", icon: "fa-file-medical" },
    { id: "analytics", label: "Analytics", icon: "fa-chart-bar" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 text-primary-600">
            <i className="fas fa-shield-alt text-2xl"></i>
            <span className="text-xl font-bold">GigShield</span>
          </div>

          {/* Navigation Links */}
          <ul className="flex space-x-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? "bg-primary-600 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <i className={`fas ${item.icon} mr-2`}></i>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* User Profile */}
          <div className="flex items-center space-x-3">
            <img
              src={userData.avatar}
              alt={userData.name}
              className="w-10 h-10 rounded-full"
            />
            <span className="text-sm font-medium text-gray-700 hidden md:block">
              {userData.name}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
