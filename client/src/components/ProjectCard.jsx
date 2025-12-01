import React from "react";

export default function ProjectCard({ project }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h5 className="text-xl font-bold tracking-tight text-gray-900">
          {project.name}
        </h5>
        <a
          href={`/projects/${project.id}`}
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          View
        </a>
      </div>
      <p className="font-normal text-gray-700 mb-3">
        Status:{" "}
        <span
          className={`font-semibold ${
            project.status === "Completed"
              ? "text-green-600"
              : project.status === "In Progress"
              ? "text-yellow-600"
              : "text-gray-600"
          }`}
        >
          {project.status}
        </span>
      </p>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {project.description}
      </p>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        By: {project.client.name}
      </p>
    </div>
  );
}
