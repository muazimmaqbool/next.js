
//in this component we will fetch the data from API i.e why we made it async

import FilterUsers from "@/components/FilterUsers";


export default async function Users(){
    const response=await fetch("https://jsonplaceholder.typicode.com/users");
    const users=await response.json()
    // console.log(users)
    return(
        <div>
            <h1>Users Fetched</h1>
            <p>List of users available:</p>
            <FilterUsers users={users}/>
        </div>
    )
}