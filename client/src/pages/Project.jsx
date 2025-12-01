import React from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { GET_PROJECT } from "../queries/ProjectQueries";
import { FaEnvelope, FaPhone, FaIdBadge } from "react-icons/fa";
import EditProjectForm from "../components/EditProjectForm";

export default function Project() {
  const { id } = useParams();
  const { loading, error, data } = useQuery(GET_PROJECT, {
    variables: { id },
  });

  if (loading)
    return (
      <div className="flex justify-center mt-10">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  if (error)
    return (
      <p className="text-red-500 text-center mt-10">Something went wrong</p>
    );

  const { name, description, status, client } = data.project;

  return (
    <div className="mx-auto w-full max-w-4xl p-5">
      <Link
        to="/"
        className="inline-block bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded mb-6 transition duration-150 ease-in-out"
      >
        Back
      </Link>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden p-8 mb-6 border border-gray-200">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">{name}</h1>
        <p className="text-gray-600 text-lg mb-6">{description}</p>

        <h5 className="text-xl font-semibold mt-3 mb-2 text-gray-700">
          Project Status
        </h5>
        <p className="text-lg font-medium text-gray-800 mb-6">{status}</p>

        {client && (
          <div className="mt-8 border-t pt-6">
            <h5 className="text-2xl font-bold mb-4 text-gray-800">
              Client Information
            </h5>
            <ul className="bg-gray-50 rounded-lg border border-gray-200 divide-y divide-gray-200">
              <li className="flex items-center p-4">
                <FaIdBadge className="text-gray-500 mr-3 text-xl" />
                <span className="font-medium text-gray-700">{client.name}</span>
              </li>
              <li className="flex items-center p-4">
                <FaEnvelope className="text-gray-500 mr-3 text-xl" />
                <span className="text-gray-600">{client.email}</span>
              </li>
              <li className="flex items-center p-4">
                <FaPhone className="text-gray-500 mr-3 text-xl" />
                <span className="text-gray-600">{client.phone}</span>
              </li>
            </ul>
          </div>
        )}
      </div>

      <EditProjectForm project={data.project} />
    </div>
  );
}
