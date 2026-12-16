export default async function Dashboard() {
  //added so loading.tsx file gets execute
  await new Promise((resolve) => {
    setTimeout(resolve, 3000);
  });
  /*
    What's happening here?
        - async makes the component an asynchronous Server Component.
        - new Promise() creates a promise.
        - setTimeout() delays resolving that promise by 3 seconds.
        - await makes Next.js wait before rendering the component's content.
        
    */
  return (
    <div>
      <h1>This is main page of Dashboard</h1>
    </div>
  );
}
