/**
 * Challenge: Set up a React app from scratch again.
 * This time, try rendering an unordered list with 2-3 list items inside
 * with why you're excited to be learning React.
 */

import ReactDom from 'react-dom/client'

const root = ReactDom.createRoot(document.getElementById('root'))
root.render(
    <ul>
        <li>
            React makes it painless to create interactive UIs.
        </li>
        <li>
            Build encapsulated components that manage their own state.
        </li>
        <li>
            Compose complex UIs from small and isolated pieces of code.
        </li>
    </ul>
)