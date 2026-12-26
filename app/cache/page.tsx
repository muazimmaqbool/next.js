import { cacheLife } from "next/cache";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export default async function CacheWorking() {
  "use cache";
  cacheLife("hours");

  const fetchedAt = new Date().toISOString();
  console.log("Fetching todos...", fetchedAt); // will be logged but time will be same
 
  const response = await fetch("https://jsonplaceholder.typicode.com/todos",);
  const todos: Todo[] = await response.json();

  return (
    <div>
      <h1>Cache in next.js</h1>
      <p>Todos:</p>
      <div className="flex flex-col gap-2 w-fit">
        {todos.slice(0, 10).map((todo: Todo) => (
          <div
            key={todo.id}
            className="flex gap-5 items-center bg-gray-700 p-2 rounded-md"
          >
            <p>{todo.title}</p>
            <p>- {todo.completed ? "Done" : "Pending"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
