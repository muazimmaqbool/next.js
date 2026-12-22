"use client";
//this component is made "client component" only to get input values

import Card from "@/components/Card";
import DynamicCard from "@/components/DynamicCard";
import { someAction } from "@/app/actions/something";

import { generateTextAction } from "@/app/actions/aiAction";
import { useState } from "react";
import ReactMarkDown from "react-markdown";
import { saveResponse } from "@/utils/localStorage";
import SavedResponses from "@/components/SavedResponses";
export default function Home() {
  //Note: use this return to understand/study next.js

  // return (
  //   <div>
  //     <h1>Hello Next.js!</h1>

  //     {/* calling server action/function */}
  //     <button
  //       className="bg-blue-500 text-white px-4 rounded hover:bg-blue-700 py-2 transition-colors cursor-pointer"
  //       onClick={someAction}
  //     >
  //       Call SomeAction
  //     </button>
  //   </div>
  // );

  //Note: use this and return for running project
  const [inputText, setinputText] = useState<string>("");
  const [title, settitle] = useState<string>("");
  const [output, setoutput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [alreadySaved, setalreadySaved] = useState<boolean>(false);
  const [reloadSavedData, setreloadSavedData] = useState<boolean>(false);

  const handleSendPrompt = async () => {
    if (!inputText.trim()) return;
    try {
      setLoading(true);
      setalreadySaved(false);
      settitle(inputText);
      const response = await generateTextAction(inputText);
      // console.log("response:", response);
      setoutput(response);
      setinputText("");
    } catch (error) {
      console.error("AI Error:", error);
      setoutput("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveResponse = () => {
    if (!output.trim()) return;
    saveResponse(title, output);
    alert("Response saved successfully!");
    setreloadSavedData((prev)=>!prev)
  };

  return (
    <main className="flex w-screen h-screen flex-col items-center px-20 py-6 pb-15 ">
      <div className="flex w-full h-full justify-start gap-3 box-border">
        <SavedResponses
          setoutput={setoutput}
          settitle={settitle}
          setalreadySaved={setalreadySaved}
          reloadSavedData={reloadSavedData}
        />
        <div className="w-[75%] flex flex-col gap-2">
          {/* header */}
          <div className="flex items-center justify-between">
            <h1 className="text-md font-semibold text-gray-600">
              Ai Response:{" "}
              <span className="text-sm font-thin text-white">{title}</span>
            </h1>

            {output && !alreadySaved && !loading && (
              <button
                onClick={handleSaveResponse}
                className="bg-gray-800 cursor-pointer hover:bg-gray-900 text-white rounded-md text-sm font-semibold px-5"
              >
                Save Response
              </button>
            )}
          </div>

          {/* main content body */}
          <div className="border border-gray-600 h-[85%] overflow-auto rounded-lg p-5 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-400 [&::-webkit-scrollbar-thumb]:rounded-full">
            {!loading && output && <ReactMarkDown>{output}</ReactMarkDown>}

            {loading && (
              <div className="flex h-full items-center justify-center gap-2">
                <div className="w-7 h-7 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-xl">AI is thinking...</p>
              </div>
            )}

            {!loading && !output && (
              <div className="flex h-full items-center justify-center">
                <p className="text-gray-500 text-lg">
                  Ask me anything! Type your question below to get started.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="input-area fixed bottom-6 px-24 py-6 flex items-center justify-between w-full">
        <input
          className=" border p-2 rounded-md w-[80%] outline-none "
          placeholder="Type your message here..."
          value={inputText}
          onChange={(e) => setinputText(e.target.value)}
        ></input>
        <button
          className="bg-blue-600 hover:bg-blue-800 text-white p-2 rounded-md w-[18%] cursor-pointer"
          onClick={handleSendPrompt}
          disabled={loading || !inputText.trim()}
        >
          {loading ? "Generating..." : "Send"}
        </button>
      </div>
    </main>
  );
}
/*
->Why 'onClick' works here as page.tsx is a server component not a client component as we have not used "use client" on top:

  1: we we have use : onClick={() => console.log("Clicked")} it will throw an error -> Event handlers cannot be passed to Client Component props.

  2. Why does your code work? : onClick={someAction}
      Here, someAction is a Server Action.
          For example: app/actions/something.ts
            "use server";

            export async function someAction() {
              console.log("Server Action executed!");
            }

    > Next.js treats Server Actions differently from normal functions.

    > When you pass a Server Action to a form or an event handler in a Client Component, Next.js creates a reference to that server-side function.

    > Important: A Server Action can be passed to a Client Component as a prop, where it can be invoked from an event handler.

  > 4. Important distinction:
        Feature	                            Server Component	              Client Component
        onClick with normal function	        No	                              Yes
        useState	                            No	                              Yes
        useEffect	                            No	                              Yes
        Fetch data	                          Yes	                              Yes
        Call Server Actions	                Through supported mechanisms	      Yes
        Access browser APIs	                  No	                              Yes

        Remember this concept:
          - Server Components handle rendering, data fetching and server-side logic.
          - Client Components handle interactivity, browser APIs and client-side state.
          - Server Actions allow Client Components to execute specific functions on the server.

        One more important thing: You can also invoke Server Actions directly through a <form action={someAction}> in a Server Component
        without adding "use client". That's another powerful feature of Next.js.

*/
