import React from "react";
import Clients from "../components/Clients";
import Projects from "../components/Projects";
import AddClientModal from "../components/AddClientModal";
import AddProjectModal from "../components/AddProjectModal";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-4 mb-8">
        <AddClientModal />
        <AddProjectModal />
      </div>
      <Projects />
      <hr className="my-8 border-gray-300" />
      <Clients />
    </div>
  );
}
