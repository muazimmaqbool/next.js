export type SavedResponse={
    id:string,
    title:string,
    content:string,
    // createdAt:string
}

const STORAGE_KEY="saved-ai-responses";

// geting all saved responses
export const getAllResponses = (): SavedResponse[] => {
  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
};

//saving a response of ai
export const saveResponse=( title:string,content:string)=>{
    const existingResponses=getAllResponses();

    const newResponse:SavedResponse={
        id:crypto.randomUUID(),
        title,
        content,
        // createdAt:new Date().toISOString,
    }
     localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([...existingResponses, newResponse])
  );

  return newResponse;
}


// deleting a response
export const deleteResponse = (id: string) => {
  const existingResponses = getAllResponses();

  const updatedResponses = existingResponses.filter(
    (response) => response.id !== id
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedResponses));
};