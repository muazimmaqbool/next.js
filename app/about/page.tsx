import React from 'react'

//here to navigate to this page simply go to: http://localhost:3000/about
//Next.js automatically creates routs based on folder and file structure
//i.e inside app > about > page.tsx
//Note to go to the About page which is inside about folder the file inside about must have the page.tsx
//try with other name it wount work
const page = () => {
  return (
    <div>
        <h1>This is the ABOUT page</h1>
    </div>
  )
}

export default page