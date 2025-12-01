import React from "react";
import ClientRow from "./ClientRow";
import { useQuery } from "@apollo/client";

import { GET_CLIENTS } from "../queries/ClientQueries.js";

export default function Clients() {
  const { loading, error, data } = useQuery(GET_CLIENTS);

  if (loading) return <p>Loading...</p>;
  if (error)
    return (
      <>
        <h2>Something went wrong</h2>
        <p>{error.message}</p>
      </>
    );
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4">Clients</h2>
      <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100">
            <tr>
              <th scope="col" className="py-3 px-6">
                Name
              </th>
              <th scope="col" className="py-3 px-6">
                Email
              </th>
              <th scope="col" className="py-3 px-6">
                Phone
              </th>
              <th scope="col" className="py-3 px-6 text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {data.clients.map((client) => (
              <ClientRow key={client.id} client={client} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
