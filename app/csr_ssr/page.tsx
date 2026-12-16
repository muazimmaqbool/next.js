"use client"

//used to teach CSR and SSR
export default function  TestPage(){
    return(
        <div>
            <h1>This page is interactive</h1>

            {/* No issue */}
            {/* <button>Click Me</button> */}

            {/* Now Next.js will throw and error: Event handlers cannot be passed to Client Component props.
                                                    <button onClick={function onClick} children=...>
                                                                    ^^^^^^^^^^^^^^^^^^
                                                    If you need interactivity, consider converting part of this to a Client Component.

            because by default it's Server side componet and we can't have onClick on server as onClick is part of DOM, it's an event listener

            Note: to make this component Client Side add this on top of the component "use client"
                  now this component is rendering as CSR
            */}
            <button onClick={()=>{alert("Button Clicked")}}>Click Me</button>
        </div>
    )
}