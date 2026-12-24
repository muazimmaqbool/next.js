
//in this component we will fetch the data from API i.e why we made it async

// import FilterUsers from "@/components/FilterUsers"; // comment this when dynamic import is used
import dynamic from "next/dynamic";
import { Suspense } from "react";

//Next.js provides dynamic imports which as also loading state so suspense is no longer required altough can be used
const FilterUsers=dynamic(()=>import("@/components/FilterUsers"),{
    loading:()=><p>Loading users...</p>
    //  suspense: true, //now supported in current next.js versions
})


export default async function Users(){
    const response=await fetch("https://jsonplaceholder.typicode.com/users");
    const users=await response.json()
    // console.log(users)
    return(
        <div>
            <h1>Users Fetched</h1>
            <p>List of users available:</p>
            {/* <Suspense fallback={<p>Loading users...</p>}> */}
                <FilterUsers users={users}/>
            {/* </Suspense> */}

            {/* Note: Suspense is commented out because we are now using dynamic imports */}
        </div>
    )
}