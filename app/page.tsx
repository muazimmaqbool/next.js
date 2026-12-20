import Card from "@/components/Card";
import DynamicCard from "@/components/DynamicCard";
import { someAction } from "@/app/actions/something";
export default function Home() {
  return (
    <div>
      <h1>Hello Next.js!</h1>

      {/* calling server action/function */}
      <button
        className="bg-blue-500 text-white px-4 rounded hover:bg-blue-700 py-2 transition-colors cursor-pointer"
        onClick={someAction}
      >
        Call SomeAction
      </button>
    </div>
  );
}
