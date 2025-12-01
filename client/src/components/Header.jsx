import React from "react";
import { FaCode } from "react-icons/fa";

export default function Header() {
  return (
    <nav className="navbar bg-gray-100 mb-4 p-4 shadow-md">
      <div className="container mx-auto">
        <a
          className="navbar-brand flex items-center gap-2 text-xl font-bold text-purple-700"
          href="/"
        >
          <FaCode className="text-3xl" />
          <div>ProjectMgmt</div>
        </a>
      </div>
    </nav>
  );
}
