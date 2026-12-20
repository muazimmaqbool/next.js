import React from "react";

/*
What is a Dynamic Component in React?
    A dynamic component is a component whose UI or content changes based on dynamic data, props, state, or user interactions.
*/

//defining props of the DynamicCard component
type DynamicCardProps = {
  title: string;
  description: string;
};

//can be called like this: <DynamicCard title="Dynamic Card Title" description="This is a dynamic card description." /> inside page.tsx file of /app folder
const DynamicCard = ({ title, description }: DynamicCardProps) => {
  // or const DynamicCard = (props: DynamicCardProps) => {... then use like this  <h1>{props.title}</h1> <p>{props.description}</p>
  return (
    <div className="card p-4 rounded shadow-md w-fit bg-gray-900">
      <h1>{title}</h1>
      <small className="text-gray-300">{description}</small>
    </div>
  );
};

export default DynamicCard;
