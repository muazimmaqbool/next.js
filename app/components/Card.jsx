import React from 'react'

/*
1. What are Components in React?
    A component is a reusable, independent piece of UI in React. It allows us to divide a user interface into smaller parts and manage them separately.
    Here Card is an simple static component which is used to display a card with a title and a subtitle.

2. What is JSX?
    JSX (JavaScript XML) is a syntax extension for JavaScript that allows us to write HTML-like code inside JavaScript.
    It makes creating UI elements easier and more readable.

3. What is a Static Component?
    A static component is a component that displays fixed content and does not depend on dynamic data, props, or state to change its UI.
*/
const Card = () => {
  return (
    <div>
        <h1>Card Component</h1>
        <h5>Simple static component</h5>
    </div>
  )
}

export default Card