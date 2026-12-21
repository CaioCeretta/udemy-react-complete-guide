# React Essentials - Challenge

In this project we will apply everything we have learned so far. It will consist of an investment calculator app, where 
we will:

Build, configure and combine components,
Manage application state

## Our task

- Add components for displaying a header, fetching user input & outputting the results table 
- Fetch and store user input (i.e., the entered investment parameters)
- Derive investments results with help of the provided utility function
- Display investment results in a HTML table
- Conditionally display an info message if an invalid duration (< 1) was informed.

## My approach

### Label and input, one on top of the other

To make two rows, with two label/inputs on each of them. What i did was, define the input-div class as a display of flex,
to space it evenly so the inputs are on both ends, and each label/input is a separate paragraph, both containing about
50% of the width, and having an element on top of the other. Having the label as a display block is also important.

#### Possible second option

We could also consider using the css grid layout instead of the flex layout.

Grid often handles equal width columns and responsive wrapping with less guesswork.

Using `display: grid` in the css of the .input-group, with `grid-template-columns: repeat(2, minmax(0, 1fr))` and a gap of
1.5rem;

would also work as expected

`grid-template-columns` explanation:

When defining this way, it will create two equal columns, where each 1fr takes half of the available space. This could also
be done without the minmax, modern browsers understand it automatically without minmax.

### Lifting state up

Instead of managing the state in the Calculator component, and to manage its own state and pass it as a prop to the
`ResultsList` component. I will hold the state inside the App component, pass a function to modify its state inside
the Calculator, and from the App component, pass the current investments for the ResultsList component.

#### There are two different ways for the setter function to function properly

##### Approach 1 - The function receives the inputIdentifier and the newValue

Instead of depending on the DOM target, the `App` defines a function that receives

`inputIdentifier`: String equal to the state key, in our case, where the investments state is going to be an "empty" object
with the keys representing the inputs, it would be something like

`initialInvestment`, `annualInvestment`, `expectedReturn` or `duration`

and `newValue` is the typed value.

Then, on the Calculator app, to call something like

`onChange(event => onChangeInput('initialInvestment', event.target.value))

This would work well because it is explicit, easy to read, and does not depend on HTML's "hidden" attribute convention.

##### Approach 2 - <input> holds a name or and id equal to the object key

If we maintain the code receiving `target` or `event`, the `input` would have something like `name="initialInvestment`
and the handler would read `target.name` and `target.value`.
But this requires us to be careful. By renaming HTML's name or id without noticing. The state object will win a new wrong
key (instead of updating the existing value).

The code would be like

```js
function handleChange(event) {
  const { name, value } = event.target;

  setInvestments(prevInvestments => ({
    ...prevInvestments,
    [name]: +value
  }))
}
```

### Back to the function

Let's stick to the first approach where we don't depend on the HTML remaining the same. but where the function receives
a onChange handler and it sends back to the parent the inputIdentifier and the newValue. Our setInvestments function would
be:

```js
function handleChange(inputIdentifier, newValue) {
  setInvestments (prevInvestments => ({
    ...prevInvestments,
    [inputIdentifier]: +newValue, // or Number(newValue)
  }))
}
```

### Dealing with the function results

Since we now have the Calculator component form, and the investments form data inside App component's investments state,
we can pass this investments object to the ResultsList component.

This component will be responsible for displaying a table with all the investments, separated by year. And which is the
more idiomatic way of running over this table and separate each year on a separate row?

The best way is not a for or while imperative repetition tools. But a map, transforming each item of the `annualData` array
into a tr

##### Why `map()` is the best choice?

. JSX expects expressions that return something. Inside of a component's return. `map()` gives back a new array without
mutating the original one.
. Stable Key: Each line has a yearData.year, so key={yearData.year} becomes natural
. Direct Reading: It is clear that each year becomes a table row

##### Why not `for`?

We could use it and return something from inside of it. But it's not the best approach. This is because in JSX we can't
directly place a `for` loop, because for is an instruction (statement), and not a expression. One thing we could do is to
mount the array outside of the return using the for and use `push(...)` a JSX inside of it and render it inside the `<tbody>`

Something like

```js
const rows = [];
for(const yearData of annualData) {
  rows.push(<tr key={yearData.year}>){/* ... */ </tr>}
}

return (
  <table id="result">
    <tbody> {rows}
  </table>
)
```

##### And when to use each?

When `for()` makes sense vs. when `map()` is best

. for + push - shines when we need to accumulate a value without re-summing: For example, to sum totalInterest += yearData.interest
year by year in a local variable while mounts each line
. map is usually best in React, by leaving explicit that we are transforming data in elements, and if we want that the
cumulative we can derive it directly



