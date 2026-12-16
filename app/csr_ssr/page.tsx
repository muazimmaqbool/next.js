// "use client"

import Button from "@/components/Button"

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
                  now only this/page component is rendering as CSR

                >By this way whole component has become Client Side
                -> Now to make only button/interactive portion of the app as Client side, we can create button inside /components folders and made only button as client side
                 -> see Button.tsx inside /components folder

            Note: Never make whole page as Client Side only make interactive portions of the page as client side
            */}
            {/* <button onClick={()=>{alert("Button Clicked")}}>Click Me</button> */}

             {/* Now we can remove the 'use client' on top */}

            <Button/> {/* in this component only this imported Button component is client component */}
        </div>
    )
}