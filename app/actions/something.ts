"use server"

//called inside page.tsx of /app folder
/*
called like this:
 <button onClick={someAction}> Call SomeAction </button>
*/
//when it's called you will see it's output in terminal
export async function someAction(){
    console.log("someAction server function called...")
}