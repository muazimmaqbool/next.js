import BackButton from "@/components/BackButton";

type profilePageProps = {
  params: Promise<{ id: number }>;
};

//route is simple: /profile/{id}
export default async function UserProfilePage({ params }: profilePageProps) {
  const { id } = await params;
  // console.log("id received:",id)

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`,
  );
  if (!response.ok) {
    return <h1>User not found</h1>;
  }

  const user = await response.json();
  // console.log(user)

  return (
    <div>
      <h2>Welcome back: {user.name}</h2>
      <div className="h-[0.5px] bg-yellow-200 w-50"/>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>
        Address: {user.address.suite},{user.address.street} - (
        {user.address.zipcode})
      </p>
      <p>City: {user.address.city}</p>
      <p>Company: {user.company.name}</p>

      <BackButton/>
    </div>
  );
}
