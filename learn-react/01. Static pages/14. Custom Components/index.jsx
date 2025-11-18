import { createRoot } from "react-dom/client"
const root = createRoot(document.getElementById("root"))

/**
 * Challenge (part 1):
 * Create a custom "Page" component
 * 
 * It should return an ordered list with the reasons why you're
 * excited to be learning React :)
 * 
 * Render the Page component.
 */

function TempPage() {
    return(
        <main>
            <img src="react-logo.png" alt="React Logo" width={'40px'}/>
            <h1>Fun Facts about React!</h1>
            <ul>
                <li>Was first release in 2013</li>
                <li>Was originally created by Jordan Walke</li>
                <li>Has well over 200k stars on GitHub</li>
                <li>Is maintained by Meta</li>
                <li>Powers thousands of enterpised apps, including mobiel apps</li>
            </ul>
        </main>
    )
}

function Page() {
    return(
        <main>
            <h1>Life is goood</h1>
        </main>
    )
}

root.render(
    <main>
        <TempPage />
        <Page />
    </main>
)
