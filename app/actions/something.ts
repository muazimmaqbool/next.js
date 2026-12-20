"use server"

//called inside page.tsx of /app folder
/*
called like this:
 <button onClick={someAction}> Call SomeAction </button>
*/
//when it's called you will see it's output in terminal i.e on your server
/*
->How does this work internally?
    It works because of some APIs, next.js has some public APIs and with the help of those API's we are able to call these functions
*/
//use cases: form submit, created new users, etc
export async function someAction(){
    console.log("someAction server function called...")
}