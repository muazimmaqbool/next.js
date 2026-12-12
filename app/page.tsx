import Card from "@/components/Card";
import DynamicCard from "@/components/DynamicCard";

export default function Home() {
  return (
    <div>
      <h1>Hello Next.js!</h1>
      <Card />
      <DynamicCard title="Dynamic Card Title" description="This is a dynamic card description." />
    </div>
  );
}
