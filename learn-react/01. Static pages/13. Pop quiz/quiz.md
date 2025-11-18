1. Where does React put all of the elements I create in JSX when I 
   call `root.render()`?

In the Dom, more specifcally, the root where the JSX is being added to the element

2. What would show up in my console if I were to run this line of code:
```
console.log(<h1>Hello world!</h1>)
```
A javaScript object

3. What's wrong with this code:
```
root.render(
    <h1>Hi there</h1>
    <p>This is my website!</p>
)
```
Need a wrapper 

4. What does it mean for something to be "declarative" instead of "imperative"?
Imperative, means that you have to like write everything out 
Declarative is more abstracted a way and you can just give a thing you want to be done

5. What does it mean for something to be "composable"?
To be able to create components that are reuseable (chucks of reuseable sections)