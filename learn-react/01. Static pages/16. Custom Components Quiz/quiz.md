1. What is a React component?
A method/function that helps modulize html elements to build build a bigger page

A: A function that returns react elements. 
2. What's wrong with this code?
```
function myComponent() {
    return (
        <small>I'm tiny text!</small>
    )
}
```
Needs to be pascal case. Should be MyComponent() {}

3. What's wrong with this code?
```
function Header() {
    return (
        <header>
            <img src="./react-logo.png" width="40px" alt="React logo" />
        </header>
    )
}

root.render(Header())
```

Should be root.render(
    <Header />
)