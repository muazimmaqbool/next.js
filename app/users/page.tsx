
//in this component we will fetch the data from API i.e why we made it async

import FilterUsers from "@/components/FilterUsers";
import { Suspense } from "react";


export default async function Users(){
    const response=await fetch("https://jsonplaceholder.typicode.com/users");
    const users=await response.json()
    // console.log(users)
    return(
        <div>
            <h1>Users Fetched</h1>
            <p>List of users available:</p>
            <Suspense fallback={<p>Loading users...</p>}>
                <FilterUsers users={users}/>
            </Suspense>
        </div>
    )
}