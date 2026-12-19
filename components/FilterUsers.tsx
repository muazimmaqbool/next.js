"use client";

import React, { useState } from "react";
import { useRouter }from "next/navigation"
type User = {
  id: number;
  name: string;
  username: string;
};
const FilterUsers = ({ users }: { users: User[] }) => {
    const router=useRouter();
  const [searchTerm, setsearchTerm] = useState("");

  const filteredUsers = users.filter((user) => {
    return user.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

   const handleSeeProfile = (id: number) => {
    // console.log("id:",id)
    router.push(`/profile/${id}`)
  };
  return (
    <div className="border border-sky-500 flex flex-col w-fit p-5 gap-5 items-center justify-center">
      <input
        type="text"
        placeholder="Search users..."
        value={searchTerm}
        onChange={(e) => setsearchTerm(e.target.value)}
      />
      <ul className="flex flex-col gap-4 w-fit">
        {filteredUsers.map((user: User) => (
          <div className="flex  gap-2" key={user.id}>
            <li className="bg-gray-500">{user.name}</li>
            <button className="cursor-pointer border-blue-100 border-1 rounded-xl px-3" onClick={()=>handleSeeProfile(user.id)}>See Profile</button>
          </div>
        ))}
      </ul>
    </div>
  );
};

export default FilterUsers;
