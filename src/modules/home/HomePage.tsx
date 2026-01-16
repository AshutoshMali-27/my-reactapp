import React, { useState } from "react";
import { DarkThemeToggle } from "flowbite-react";
import Header from "./layout/Header";
import Sidebar from "./layout/Sidebar";

import Footer from "./layout/Footer";

import { Outlet } from "react-router-dom";

export default function HomePage() {
  const [issidebaropen, setissidebaropen] = useState(false);
  const toggleSidebar = () => {
    debugger;
    setissidebaropen(!issidebaropen);
  };
  const masterpage = issidebaropen ? "  sm:ml-64 " : " sm:ml-15";
  return (
    <>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <Header onToggleSidebar={toggleSidebar} />
        <Sidebar isOpen={issidebaropen} />
        <div className={`p-4 ${masterpage}`}>
          <div className="mt-14 rounded-lg border-2 border-dashed border-gray-200 p-4 dark:border-gray-700">
            <Outlet />
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
