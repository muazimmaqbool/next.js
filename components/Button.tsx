'use client'
//removing 'use client' will throw and error : see file inside 'csr_ssr' folder

//used inside 'csr_ssr' folder and this button will render as client side
const Button = () => {
  return (
    <button onClick={()=>alert("You Clicked Me!")}>Click Me!</button>
  )
}

export default Button