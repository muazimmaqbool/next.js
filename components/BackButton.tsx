"use client";

import { useRouter } from "next/navigation";
import React from "react";

//used inside page.tsx of Profile/[id]
const BackButton = () => {
  const router = useRouter();
  return (
    <button
      className="cursor-pointer rounded-xl outline outline-lime-700 px-3 mt-5 bg-lime-700"
      onClick={() => router.back()}
    >
      Back Button
    </button>
  );
};

export default BackButton;
