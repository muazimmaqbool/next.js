"use client";
import React, { useEffect, useState } from "react";
import {
  getAllResponses,
  deleteResponse,
  SavedResponse,
} from "@/utils/localStorage";
import { MdDelete } from "react-icons/md";
import { FaLocationArrow } from "react-icons/fa";
interface Props {
  setoutput: (value: string) => void;
  settitle:(value:string)=>void;
  setalreadySaved:(value:boolean)=>void;
  reloadSavedData:boolean
}
const SavedResponses = ({ setoutput,settitle,setalreadySaved,reloadSavedData}: Props) => {
  const [responses, setresponses] = useState<SavedResponse[]>([]);

  useEffect(() => {
    setresponses(getAllResponses());
  }, [reloadSavedData]);

  const handleDelete = (id: string) => {
    deleteResponse(id);
    setresponses(getAllResponses());
    setoutput("")
  };

  const displayTitle=(title:string)=>{
    if(!title) return
    if(title.trim().length>35){
        return title.slice(0,35)+"..."
    }else{
        return title
    }
  }
  return (
    <main className="w-[25%] flex flex-col gap-2">
      <h1 className="text-md font-semibold text-gray-600">Saved AI Responses:</h1>

      {responses.length === 0 && <p>No saved responses yet.</p>}
      <div className="border border-gray-600 py-4 px-2 rounded-lg flex flex-col gap-3 overflow-auto h-[85%] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-400 [&::-webkit-scrollbar-thumb]:rounded-full">
        {responses.map((response) => (
          <div
            key={response.id}
            className="flex items-center justify-between bg-gray-800 rounded-lg p-2 hover:bg-gray-900"
          >
            <p>{displayTitle(response.title)}</p>

            <div className="flex items-center gap-2 ">
              <FaLocationArrow
                onClick={() => {setoutput(response.content);settitle(response.title);setalreadySaved(true)}}
                className=" text-lg text-sky-700 cursor-pointer"
              />

              <MdDelete
                onClick={() => handleDelete(response.id)}
                className="text-2xl text-red-500 cursor-pointer"
              />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default SavedResponses;
