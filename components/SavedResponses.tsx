"use client";
import React, { useEffect, useState } from "react";
import {
  getAllResponses,
  deleteResponse,
  SavedResponse,
} from "@/utils/localStorage";
interface Props {
  setoutput: (value: string) => void;
}
const SavedResponses = ({ setoutput }: Props) => {
  const [responses, setresponses] = useState<SavedResponse[]>([]);

  useEffect(() => {
    setresponses(getAllResponses());
  }, []);

  const handleDelete = (id: string) => {
    deleteResponse(id);
    setresponses(getAllResponses());
  };

  return (
    <main className="w-[30%]">
      <h1 className="text-md font-bold">Saved AI Responses:</h1>

      {responses.length === 0 && <p>No saved responses yet.</p>}

      {responses.map((response) => (
        <div key={response.id} className="border border-gray-600 p-4 mb-4 rounded-lg">
          <div className="flex items-center justify-between">
            <p>{response.title}</p>

          <div className="flex items-center gap-2">
            <p className="text-sm text-gray-500" onClick={()=>setoutput(response.content)}>
            Open
          </p>

          <button
            onClick={() => handleDelete(response.id)}
            className="text-red-500"
          >
            Delete
          </button>
          </div>
          </div>
        </div>
      ))}
    </main>
  );
};

export default SavedResponses;
