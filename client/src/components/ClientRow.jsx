import React from "react";
import { FaTrash } from "react-icons/fa";
import { useMutation } from "@apollo/client";
import { DELETE_CLIENT, GET_CLIENTS } from "../queries/ClientQueries.js";
import { GET_PROJECTS } from "../queries/ProjectQueries.js";

export default function ClientRow({ client }) {
  const [deleteClient] = useMutation(DELETE_CLIENT, {
    variables: { id: client.id },
    //     refetchQueries: [{ query: GET_CLIENTS }],

    // update client and project cache without refetching
    update(cache, { data: { deleteClient } }) {
      const { clients } = cache.readQuery({ query: GET_CLIENTS });
      cache.writeQuery({
        query: GET_CLIENTS,
        data: {
          clients: clients.filter((c) => c.id !== deleteClient.id),
        },
      });

      const { projects } = cache.readQuery({ query: GET_PROJECTS });
      cache.writeQuery({
        query: GET_PROJECTS,
        data: {
          projects: projects.filter(
            (project) => project.client.id !== deleteClient.id
          ),
        },
      });
    },
  });
  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50">
      <td className="py-3 px-6 text-left whitespace-nowrap">{client.name}</td>
      <td className="py-3 px-6 text-left">{client.email}</td>
      <td className="py-3 px-6 text-left">{client.phone}</td>
      <td className="py-3 px-6 text-center">
        <button
          onClick={() => deleteClient()}
          className="text-red-500 hover:text-red-700 transition duration-150 ease-in-out"
        >
          <FaTrash />
        </button>
      </td>
    </tr>
  );
}
