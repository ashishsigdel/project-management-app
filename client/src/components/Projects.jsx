import React from "react";
import ProjectCard from "./ProjectCard";
import { useQuery } from "@apollo/client";

import { GET_PROJECTS } from "../queries/ProjectQueries.js";

export default function Projects() {
  const { loading, error, data } = useQuery(GET_PROJECTS);
  if (loading) return <p>Loading...</p>;
  if (error)
    return (
      <>
        <h2>Something went wrong</h2>
        <p>{error.message}</p>
      </>
    );
  const projects = data.projects;

  if (projects.length === 0) {
    return <p className="mt-6">No projects available.</p>;
  }

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold mb-4">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
