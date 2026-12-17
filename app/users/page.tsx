
//in this component we will fetch the data from API i.e why we made it async

type User={
    id:number;
    name:string;
    username:string;
}
export default async function Users(){
    const response=await fetch("https://jsonplaceholder.typicode.com/users");
    const users=await response.json()
    return(
        <div>
            <h1>Users Fetched</h1>
            <p>List of users available:</p>
            <ul className="pl-5 flex flex-col gap-4 w-fit">
                {users.map((user:User)=>(
                    <li className="bg-gray-500" key={user.id}>{user.name}</li>
                ))}
            </ul>
        </div>
    )
}