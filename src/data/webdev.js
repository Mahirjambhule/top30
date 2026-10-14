export const webdevData = {
  title: "HTML, CSS, & JavaScript",
  description:
    "Master semantic HTML, modern CSS (Flexbox, Grid, Box Model, Specificity), and core JavaScript (Closures, Event Loop, Promises, Prototypal Inheritance, `this`, Debounce).",
  icon: "layout",
  questions: [
    {
      id: 1,
      q: "What is the structural purpose of Semantic HTML, and why is it important?",
      a: `**Simple Answer**

Semantic HTML means using HTML tags that **clearly describe their meaning and purpose to both the browser and the developer**, rather than wrapping everything in generic \`<div>\` and \`<span>\` tags.

**Non-Semantic vs. Semantic**

* **Non-Semantic**: \`<div class="header">\`, \`<div class="footer">\`, \`<div class="nav">\`
* **Semantic**: \`<header>\`, \`<nav>\`, \`<main>\`, \`<article>\`, \`<section>\`, \`<aside>\`, \`<footer>\`

**Why is it important?**

1. **Accessibility (a11y)**: Screen readers for visually impaired users use semantic landmarks to jump straight to navigation, articles, or search bars.
2. **SEO (Search Engines)**: Google's web crawler understands that an \`<article>\` contains primary content, boosting ranking compared to generic divs.
3. **Developer Readability**: It's 10x easier to read and maintain a codebase that uses clean semantic tags.

**Easy Trick to Remember**

Semantic HTML = Labeling storage boxes with "Shoes", "Books", and "Dishes" instead of labeling every single box "Stuff".`
    },
    {
      id: 2,
      q: "What is the HTML5 DOCTYPE declaration, and what happens if you omit it?",
      a: `**Simple Answer**

\`<!DOCTYPE html>\` is an instruction placed at the very first line of an HTML document that tells the browser: **"Please render this page using modern HTML5 web standards."**

**What happens if you omit it?**

The browser falls into **Quirks Mode**!

In Quirks Mode, the browser pretends it is Internet Explorer 5 from 1999 to support 25-year-old legacy websites. This causes:
* Broken CSS box models (padding increases element width unpredictably)
* Inconsistent font rendering
* Modern CSS Flexbox and Grid bugs across different browsers

**The HTML5 Standard**

In older HTML versions, DOCTYPE was a long, ugly SGML reference. In HTML5, it is case-insensitive and refreshingly simple:
\`\`\`html
<!DOCTYPE html>
<html>
...
\`\`\`

**Easy Trick to Remember**

DOCTYPE = The secret handshake that tells the browser: "I am modern code; don't treat me like Internet Explorer 5."`
    },
    {
      id: 3,
      q: "Explain the absolute difference between block, inline, and inline-block elements.",
      a: `**Simple Answer**

* **Block**: Starts on a **new line** and expands to fill **100% of the available width**. Respects \`width\`, \`height\`, \`margin\`, and \`padding\` on all 4 sides (e.g., \`<div>\`, \`<p>\`, \`<h1>\`).
* **Inline**: Flows **inside text without breaking onto a new line**. Takes only as much width as its content. **Ignores** \`width\` and \`height\`, and vertical margins do not push surrounding elements away (e.g., \`<span>\`, \`<a>\`, \`<strong>\`).
* **Inline-Block**: Sits **side-by-side on the same line like an inline element**, BUT respects **custom \`width\`, \`height\`, margins, and paddings like a block element** (e.g., \`<button>\`, \`<input>\`, \`<img>\`).

**Comparison Table**

| Feature | Block | Inline | Inline-Block |
|---|:---:|:---:|:---:|
| Starts on new line? | ✓ Yes | ✗ No | ✗ No |
| Custom Width / Height? | ✓ Yes | ✗ No | ✓ Yes |
| Top/Bottom Margin? | ✓ Yes | ✗ No effect | ✓ Yes |

**Easy Trick to Remember**

Block = A heavy brick (takes its own row). Inline = A word in a sentence. Inline-block = An emoji or button placed right inside a sentence.`
    },
    {
      id: 4,
      q: "What is the CSS Box Model, and how does box-sizing affect it?",
      a: `**Simple Answer**

Every HTML element on a webpage is a rectangular box made of four concentric layers:
1. **Content**: The text, image, or video.
2. **Padding**: Transparent space *inside* the box, surrounding the content.
3. **Border**: The frame wrapped around the padding.
4. **Margin**: Transparent space *outside* the border, separating the element from neighbors.

**The Box-Sizing Revolution**

* **\`content-box\` (Browser Default - Annoying)**:
  - If you set \`width: 200px\`, \`padding: 20px\`, and \`border: 5px\`, the actual visible width on screen becomes:
  \`200 + 20(left) + 20(right) + 5(left) + 5(right) = 250px!\`
* **\`border-box\` (Modern Standard - Intuitive)**:
  - The \`width: 200px\` includes content + padding + border! If you add 20px padding, the content shrinks inside to keep the total box exactly **200px**!

**Universal Best Practice**

Every modern CSS reset starts with:
\`\`\`css
*, *::before, *::after {
  box-sizing: border-box;
}
\`\`\`

**Easy Trick to Remember**

\`border-box\` means the dimensions you specify represent the *outer shipping box size*, not the toy inside.`
    },
    {
      id: 5,
      q: "How does CSS Specificity calculate which styles take priority?",
      a: `**Simple Answer**

CSS Specificity is the **scoring algorithm browsers use to decide which CSS rule wins** when multiple conflicting rules target the exact same element.

**The 4-Column Specificity Score: \`(Inline, ID, Class, Element)\`**

1. **Inline Styles** (\`style="..."\`): **Score: 1, 0, 0, 0** (Beats all external stylesheet selectors).
2. **IDs** (\`#header\`): **Score: 0, 1, 0, 0** (Very high priority).
3. **Classes, Attributes, Pseudo-classes** (\`.btn\`, \`[type="text"]\`, \`:hover\`): **Score: 0, 0, 1, 0**.
4. **Elements & Pseudo-elements** (\`div\`, \`p\`, \`::before\`): **Score: 0, 0, 0, 1**.
5. Universal selector (\`*\`): **Score: 0, 0, 0, 0**.

**Comparison Example**

* \`p\` = \`(0, 0, 0, 1)\`
* \`.card p\` = \`(0, 0, 1, 1)\`
* \`#sidebar .card p\` = \`(0, 1, 1, 1)\`  <-- WINS!

**Rule of Tie-Breakers**

If two rules have the exact same specificity score, the **rule written lower down in the stylesheet wins** (Cascading order).

**Easy Trick to Remember**

Specifics beat generics: One ID beats 100 classes combined.`
    },
    {
      id: 6,
      q: "What does the `!important` flag do, and why should you avoid it?",
      a: `**Simple Answer**

Adding \`!important\` to a CSS rule **overrides all normal specificity rules**, forcing that style to apply regardless of selector scores.

**Why should you avoid it in production?**

1. **Destroys the Natural Cascade**: It breaks the natural inheritance model of CSS.
2. **Creates an Escalation War**: The only way to override an \`!important\` rule later is to write *another* selector with \`!important\` and higher specificity! Soon, your stylesheet is littered with hundreds of \`!important\` declarations.
3. **Maintenance Nightmare**: Components become impossible to theme or customize.

**When is it actually acceptable?**

* Overriding stubborn inline styles injected by third-party JavaScript widgets.
* One-off utility classes (e.g., \`.hidden { display: none !important; }\`).

**Easy Trick to Remember**

\`!important\` is like shouting with a megaphone. Once one developer starts shouting, everyone has to shout to be heard.`
    },
    {
      id: 7,
      q: "Explain the difference between absolute, relative, fixed, and sticky positioning.",
      a: `**Simple Answer**

The CSS \`position\` property controls how an element sits within the page layout flow:

* **static** (default): Normal page flow. \`top\`, \`left\`, \`z-index\` have zero effect.
* **relative**: Stays in the normal flow, but can be shifted using \`top\`/\`left\` relative to its own natural starting spot. Crucially, it acts as the **anchor parent** for absolute children!
* **absolute**: Ripped completely out of the normal page flow (other elements act like it doesn't exist). Positioned relative to its **closest positioned ancestor** (an ancestor with relative/absolute/fixed).
* **fixed**: Ripped out of page flow. Positioned strictly relative to the **browser viewport**. Stays glued to the screen when you scroll (like a sticky header or back-to-top button).
* **sticky**: A hybrid! Behaves like \`relative\` until the user scrolls past a threshold (e.g., \`top: 0\`), at which point it snaps and acts like \`fixed\`.

**Easy Trick to Remember**

Relative = Nudges from home. Absolute = Flies freely inside parent. Fixed = Glued to glass screen. Sticky = Walks until it hits the ceiling, then sticks.`
    },
    {
      id: 8,
      q: "What is the structural difference between Flexbox and CSS Grid layout engines?",
      a: `**Simple Answer**

* **Flexbox**: A **One-Dimensional (1D)** layout model. It aligns elements either along a single Row OR a single Column at a time.
* **CSS Grid**: A **Two-Dimensional (2D)** layout model. It manages both **Rows AND Columns simultaneously** in a coordinated grid.

**When to use which?**

* Use **Flexbox**:
  - Distributing space inside a navigation bar or button row
  - Centering an item vertically and horizontally
  - Dynamic content where items should wrap organically
* Use **CSS Grid**:
  - Full-page responsive layouts (Header, Sidebar, Main Content, Footer)
  - Image galleries and dashboards with rigid columns and rows
  - Overlapping components without using absolute positioning

**Rule of Thumb**

Flexbox is **content-first** (items dictate their own width); CSS Grid is **layout-first** (the grid structure dictates where items fit).

**Easy Trick to Remember**

Flexbox = Beaded necklace on a single string. Grid = A chessboard with rows and columns.`
    },
    {
      id: 9,
      q: "How do `justify-content` and `align-items` work inside a Flex container?",
      a: `**Simple Answer**

Inside a flex container, alignment depends on two perpendicular axes: the **Main Axis** and the **Cross Axis**:

* **\`justify-content\`**: Aligns items along the **MAIN AXIS**.
  - If \`flex-direction: row\` (default), Main Axis is **horizontal** (left to right).
  - Values: \`flex-start\`, \`center\`, \`flex-end\`, \`space-between\`, \`space-around\`, \`space-evenly\`.
* **\`align-items\`**: Aligns items along the **CROSS AXIS**.
  - If \`flex-direction: row\`, Cross Axis is **vertical** (top to bottom).
  - Values: \`stretch\` (default), \`center\`, \`flex-start\`, \`flex-end\`, \`baseline\`.

**The Ultimate Centering Snippet**

\`\`\`css
.center-box {
  display: flex;
  justify-content: center; /* Centers horizontally on row */
  align-items: center;     /* Centers vertically on row */
}
\`\`\`

**Crucial Gotcha**

If you change to \`flex-direction: column\`, the axes flip! \`justify-content\` now controls vertical alignment and \`align-items\` controls horizontal alignment!

**Easy Trick to Remember**

Justify = Main highway. Align = Cross street.`
    },
    {
      id: 10,
      q: "What is the operational difference between the `z-index` property and Stacking Contexts?",
      a: `**Simple Answer**

\`z-index\` controls the 3D stacking order of overlapping elements along the z-axis (front-to-back). However, \`z-index\` only works within its own **Stacking Context**!

**The "Why is my z-index: 99999 not working?" Mystery**

You set \`z-index: 99999\` on a modal, but it still appears underneath a sidebar with \`z-index: 2\`.
*Why?* Because your modal lives inside a parent with a lower stacking context!
A child element can **never escape or outrank its parent's stacking context**, just like a child cannot be richer than their parent company on the global ledger.

**What creates a new Stacking Context?**

* Setting \`position: relative/absolute\` with a \`z-index\` other than \`auto\`
* Setting \`opacity\` less than 1
* Setting \`transform\`, \`filter\`, or \`perspective\`
* Using \`isolation: isolate\`

**Easy Trick to Remember**

Stacking Context = An elevator. If you are on the 2nd floor, climbing to the top of your bunk bed will never make you taller than someone standing on the 5th floor.`
    },
    {
      id: 11,
      q: "What are the primary differences between `var`, `let`, and `const` in JavaScript?",
      a: `**Simple Answer**

These are the three keywords used to declare variables in JavaScript:

* **\`var\` (Legacy ES5)**: Function-scoped. Can be redeclared and reassigned. Hoisted and initialized with \`undefined\`. Causes many scoping bugs.
* **\`let\` (Modern ES6)**: Block-scoped (\`{}\`). Cannot be redeclared in the same scope, but can be reassigned. Hoisted in Temporal Dead Zone (TDZ).
* **\`const\` (Modern ES6)**: Block-scoped. Cannot be redeclared or reassigned. Must be initialized immediately.

**Comparison Table**

| Feature | var | let | const |
|---|:---:|:---:|:---:|
| Scope | **Function** scope | **Block** scope (\`{}\`) | **Block** scope (\`{}\`) |
| Hoisting | Hoisted & set to \`undefined\` | Hoisted in TDZ (throws ReferenceError) | Hoisted in TDZ |
| Reassignment | ✓ Yes | ✓ Yes | ✗ No |
| Redeclaration | ✓ Yes (silent bugs!) | ✗ No | ✗ No |

**Key Gotcha with \`const\` Objects**

\`const\` prevents reassigning the variable pointer, but **does NOT freeze the internal object properties**:
\`\`\`javascript
const user = { name: "Alice" };
user.name = "Bob"; // VALID! Properties can be mutated.
user = { name: "Charlie" }; // ERROR! Cannot reassign variable.
\`\`\`

**Easy Trick to Remember**

Default to \`const\`. If the value needs to change in a loop/counter, use \`let\`. Never touch \`var\`.`
    },
    {
      id: 12,
      q: "Explain Hoisting in JavaScript execution phases.",
      a: `**Simple Answer**

Hoisting is JavaScript's default behavior of **moving variable and function declarations to the top of their containing scope during the compilation/creation phase**, before any code is executed.

**How Different Declarations Hoist**

1. **Function Declarations**: Completely hoisted with their entire body! You can call \`sayHi()\` on line 1 before its definition:
   \`\`\`javascript
   sayHi(); // Works! Prints "Hi"
   function sayHi() { console.log("Hi"); }
   \`\`\`
2. **\`var\` variables**: Hoisted, but initialized with \`undefined\`. If you access it before declaration, it returns \`undefined\`, not an error.
3. **\`let\` and \`const\`**: Hoisted, but NOT initialized. They live in the **Temporal Dead Zone (TDZ)** from the start of the block until the declaration line. Accessing them early throws \`ReferenceError\`!

**Easy Trick to Remember**

Function declarations get VIP front-row seating before the doors open; \`var\` gets an empty seat reserved with a placeholder; \`let\`/\`const\` are locked outside until their name is called.`
    },
    {
      id: 13,
      q: "What are the JavaScript Data Types, and what is the difference between Primitive and Reference types?",
      a: `**Simple Answer**

JavaScript has **7 Primitive types** and **1 Reference type**:
* **Primitive Types**: \`string\`, \`number\`, \`bigint\`, \`boolean\`, \`undefined\`, \`symbol\`, \`null\`.
* **Reference Type**: \`Object\` (including Arrays, Functions, Dates, Maps, Sets).

**The Storage Difference**

* **Primitives**: Stored directly in the **Call Stack** by value. They are **immutable**. When copied, an independent duplicate is created:
  \`\`\`javascript
  let a = 10;
  let b = a; // b is a separate copy!
  b = 20;    // a remains 10!
  \`\`\`
* **Reference Types**: Stored in the **Heap Memory**. The variable in the stack holds only a **memory address (pointer)** to the heap. When copied, only the pointer is copied:
  \`\`\`javascript
  let obj1 = { name: "Alice" };
  let obj2 = obj1; // Copies the address!
  obj2.name = "Bob";
  console.log(obj1.name); // "Bob" - Both point to the same object!
  \`\`\`

**Easy Trick to Remember**

Primitive = Giving someone a printed paper copy of a photo. Reference = Giving someone the URL link to a shared Google Photos album.`
    },
    {
      id: 14,
      q: "Explain implicit type coercion and the absolute difference between `==` and `===`.",
      a: `**Simple Answer**

* **\`==\` (Loose Equality)**: Compares two values **WITH implicit type coercion**. If the types are different, JavaScript attempts to convert them to matching types before comparing.
* **\`===\` (Strict Equality)**: Compares **both VALUE and TYPE** without coercion. If types differ, it returns \`false\` immediately.

**The Chaos of Loose Equality (\`==\`)**

Because of implicit coercion rules:
* \`0 == false\` -> \`true\` (both coerced to numbers)
* \`"" == 0\` -> \`true\`
* \`null == undefined\` -> \`true\`
* \`[1] == 1\` -> \`true\`

**Strict Equality (\`===\`) is Clean & Predictable**

* \`0 === false\` -> \`false\` (number vs boolean)
* \`"" === 0\` -> \`false\` (string vs number)
* \`null === undefined\` -> \`false\`

**Industry Best Practice**

Always use **\`===\`** 100% of the time. The only acceptable exception is \`if (val == null)\`, which conveniently catches both \`null\` and \`undefined\` in one check.

**Easy Trick to Remember**

\`==\` tries to force round pegs into square holes; \`===\` demands identical shape and color.`
    },
    {
      id: 15,
      q: "What is a Closure in JavaScript, and what is its primary production use case?",
      a: `**Simple Answer**

A Closure is a function that **remembers and retains access to variables from its outer (lexical) parent scope**, even after that outer parent function has completely finished executing and returned.

**Visual Code Example**

\`\`\`javascript
function createCounter() {
    let count = 0; // Private variable trapped inside closure!
    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2 (Remembers 'count' even though createCounter finished!)
\`\`\`

**Primary Production Use Cases**

1. **Data Privacy / Encapsulation**: Emulating private variables before modern \`#privateField\` syntax existed.
2. **Function Factories**: Functions that configure and return specialized functions (e.g., \`multiplyBy(5)\`).
3. **Event Handlers & Callbacks**: Keeping access to state when triggering click listeners or API calls.
4. **Memoization / Caching**: Caching previous function results in a private closure map.

**Easy Trick to Remember**

Closure = A backpack a function packs with snacks (variables) from its hometown before leaving home forever.`
    },
    {
      id: 16,
      q: "How does the JavaScript Event Loop manage asynchronous tasks?",
      a: `**Simple Answer**

JavaScript is **single-threaded** (has only one Call Stack and can do one thing at a time). The **Event Loop** is the coordinator that allows JS to handle asynchronous operations (like timers, network fetches, disk reads) without freezing the UI.

**The 4 Key Players**

1. **Call Stack**: Where synchronous code executes one line at a time.
2. **Web APIs**: Background threads provided by browser/Node.js that handle timers (\`setTimeout\`), DOM events, and HTTP requests (\`fetch\`).
3. **Task Queue (Callback Queue)**: Where completed async callbacks wait in line.
4. **Event Loop**: A continuous loop that watches the Call Stack. **If and only if the Call Stack is completely empty**, it takes the first waiting callback from the queue and pushes it onto the stack!

\`\`\`text
[ Call Stack ]  <===== Event Loop checks if empty! <===== [ Microtask Queue (Promises) ]
                                                           [ Macrotask Queue (setTimeout) ]
\`\`\`

**Easy Trick to Remember**

Event Loop = A restaurant host who waits until a table is completely clean before seating the next waiting guest.`
    },
    {
      id: 17,
      q: "What is the operational difference between the Microtask Queue and the Macrotask Queue?",
      a: `**Simple Answer**

Both queues hold asynchronous callbacks, but the **Microtask Queue has absolute VIP priority over the Macrotask Queue**. The Event Loop will drain **EVERY single microtask** before executing even one macrotask!

**What goes where?**

* **Microtasks**: \`Promise.then()\`, \`catch()\`, \`finally()\`, \`queueMicrotask()\`, \`MutationObserver\`, \`process.nextTick\` (Node.js).
* **Macrotasks (Task Queue)**: \`setTimeout()\`, \`setInterval()\`, \`setImmediate()\`, I/O, DOM events.

**Classic Interview Puzzle**

\`\`\`javascript
console.log("1");
setTimeout(() => console.log("2"), 0); // Macrotask
Promise.resolve().then(() => console.log("3")); // Microtask
console.log("4");

// Output: 1 -> 4 -> 3 -> 2
\`\`\`

*Why?* \`1\` and \`4\` are synchronous. Then the stack empties. The Event Loop prioritizes the microtask (\`3\`) ahead of the macrotask (\`2\`)!

**Easy Trick to Remember**

Microtask = First-class VIP passengers boarding the plane first. Macrotask = General boarding line.`
    },
    {
      id: 18,
      q: "Explain how Prototypical Inheritance works in JavaScript.",
      a: `**Simple Answer**

In JavaScript, objects do not inherit from classical blueprint classes. Instead, **every JavaScript object has a hidden link (\`__proto__\`) pointing to another object called its Prototype**.

**The Prototype Chain**

When you ask for a property on an object (\`user.toString()\`) that doesn't exist on that object:
1. JS looks at \`user\`. Not found?
2. Follows \`user.__proto__\` to \`User.prototype\`. Not found?
3. Follows \`__proto__\` to \`Object.prototype\`. Found! It runs \`toString()\`.
4. If it reaches \`null\` without finding the property, it returns \`undefined\`.

**Why is it powerful?**

Memory efficiency! If you create 10,000 user objects, they don't each duplicate a copy of \`login()\` in memory. They all share one single \`login()\` function stored on the prototype!

**ES6 Classes Under the Hood**

ES6 \`class Car extends Vehicle\` is pure **syntactic sugar** over prototypes — under the hood, it still sets up the exact same \`__proto__\` chain.

**Easy Trick to Remember**

Prototype = Asking your dad if you can borrow a tool you don't own. If he doesn't have it, he asks his dad (grandpa).`
    },
    {
      id: 19,
      q: "What does the `this` keyword point to in JavaScript across different invocation contexts?",
      a: `**Simple Answer**

In JavaScript, \`this\` is **NOT determined by where a function is written, but HOW and WHERE the function is CALLED**.

**The 4 Binding Rules (Ranked Lowest to Highest Priority)**

1. **Default Binding**: Called as standalone function: \`foo()\`. Points to \`window\` (or \`undefined\` in strict mode).
2. **Implicit Binding**: Called as an object method: \`user.foo()\`. Points to the **object left of the dot** (\`user\`).
3. **Explicit Binding**: Called via \`foo.call(obj)\`, \`foo.apply(obj)\`, or \`foo.bind(obj)\`. Points to the **explicitly passed object**.
4. **New Binding**: Called with \`new Foo()\`. Points to the **newly created empty object instance**.

**The Special Case: Arrow Functions**

Arrow functions have **NO \`this\` of their own**! They capture \`this\` lexically from their enclosing parent scope at the moment they are created, ignoring all 4 rules above!

**Easy Trick to Remember**

Look to the left of the dot at call-time. If there is no dot, it's global (or undefined). If it's an arrow function, look at the parent.`
    },
    {
      id: 20,
      q: "Explain the purpose and differences between `call()`, `apply()`, and `bind()`.",
      a: `**Simple Answer**

All three methods allow you to **explicitly set what the \`this\` keyword points to inside a function**.

**Differences**

* **\`call(thisArg, arg1, arg2, ...)\`**: Invokes the function **immediately**, passing arguments as a **comma-separated list**.
* **\`apply(thisArg, [arg1, arg2, ...])\`**: Invokes the function **immediately**, passing arguments as an **Array**.
* **\`bind(thisArg, arg1, ...)\`**: Does NOT invoke immediately! It returns a **brand-new copy of the function with \`this\` permanently locked** to the provided object, ready to be called later.

**Code Example**

\`\`\`javascript
function greet(city, country) {
    console.log(\`Hi, I'm \${this.name} from \${city}, \${country}\`);
}
const person = { name: "Alex" };

greet.call(person, "Paris", "France");      // Runs immediately, comma args
greet.apply(person, ["Paris", "France"]);   // Runs immediately, array args

const boundGreet = greet.bind(person, "Paris", "France");
boundGreet(); // Runs later!
\`\`\`

**Easy Trick to Remember**

**C**all = **C**ommas. **A**pply = **A**rray. **B**ind = **B**uilds a new function for later.`
    },
    {
      id: 21,
      q: "What is a Promise, and what are its three internal operational states?",
      a: `**Simple Answer**

A Promise is an object representing the **eventual completion (or failure) of an asynchronous operation** and its resulting value.

**The Three Internal States**

1. **Pending**: Initial state. The async task is still running (e.g., waiting for server response).
2. **Fulfilled (Resolved)**: The operation completed successfully. Has a permanent result value.
3. **Rejected**: The operation failed. Has a reason/error.

**Immutability Rule**

A promise can transition from Pending to Fulfilled, or from Pending to Rejected. **Once resolved or rejected, it can never change state again!**

**Example**

\`\`\`javascript
const fetchUser = new Promise((resolve, reject) => {
    setTimeout(() => {
        const success = true;
        if (success) resolve({ id: 1, name: "Alice" });
        else reject(new Error("User not found"));
    }, 1000);
});

fetchUser
    .then(user => console.log(user))
    .catch(err => console.error(err));
\`\`\`

**Easy Trick to Remember**

Promise = Ordering food at a restaurant. You get a receipt buzzer (Pending). It either buzzes when food is ready (Fulfilled) or the kitchen says they ran out of steak (Rejected).`
    },
    {
      id: 22,
      q: "How does `async/await` syntax work under the hood, and how does it handle errors?",
      a: `**Simple Answer**

\`async/await\` is modern syntactic sugar built on top of **Promises and Generators**. It makes asynchronous code look and read like clean, synchronous top-to-bottom code.

**How it works under the hood**

1. Marking a function \`async\` guarantees that it **always returns a Promise** (wrapping any raw return value).
2. The \`await\` keyword pauses the execution of that specific async function, yielding control back to the Event Loop until the awaited Promise settles.
3. Once settled, the JavaScript engine resumes the async function with the resolved value.

**Error Handling: The \`try/catch\` Block**

Instead of chaining \`.catch()\`, you catch errors naturally with standard \`try/catch\`:
\`\`\`javascript
async function loadData() {
    try {
        const res = await fetch("https://api.example.com/items");
        const data = await res.json();
        return data;
    } catch (error) {
        console.error("Network failed:", error);
    }
}
\`\`\`

**Easy Trick to Remember**

\`async/await\` = Reading a book where a bookmark holds your place while you step away for coffee, resuming on the exact same word.`
    },
    {
      id: 23,
      q: "What is Callback Hell, and how do Promises solve it?",
      a: `**Simple Answer**

Callback Hell (the "Pyramid of Doom") happens when multiple asynchronous operations depend on each other and are nested inside each other, creating unreadable, deeply indented, unmaintainable code.

**The Horror: Callback Hell**

\`\`\`javascript
getUser(userId, (user) => {
    getOrders(user.id, (orders) => {
        getOrderDetails(orders[0].id, (details) => {
            getTracking(details.trackingId, (status) => {
                // Nested 5 levels deep! Error handling is a nightmare!
            });
        });
    });
});
\`\`\`

**The Solution: Flat Promise Chaining / async-await**

\`\`\`javascript
// Flat, readable, single centralized error handler!
const user = await getUser(userId);
const orders = await getOrders(user.id);
const details = await getOrderDetails(orders[0].id);
const status = await getTracking(details.trackingId);
\`\`\`

**Easy Trick to Remember**

Callback Hell = Russian nesting dolls of code. Promises = A straight assembly line conveyor belt.`
    },
    {
      id: 24,
      q: "Explain Event Bubbling vs. Event Capturing inside the DOM tracking engines.",
      a: `**Simple Answer**

When an event (like a button click) occurs in the DOM, it doesn't just hit the button; it travels through the document in two opposite directions:

1. **Capturing Phase (Trickling)**: The event travels **downwards from the \`window\` root, through ancestors, down to the target element**.
2. **Target Phase**: The event reaches the actual clicked element.
3. **Bubbling Phase (Default)**: The event **bubbles upwards from the target element, through all parent ancestors, back up to \`window\`**.

\`\`\`text
Window ──(1. Capturing Down)──> Body ──> Div ──> [ Button (2. Target) ]
Window <──(3. Bubbling Up)──── Body <── Div <──┘
\`\`\`

**Controlling Bubbling**

* By default, \`addEventListener('click', fn)\` listens during the **Bubbling phase**.
* To stop an event from continuing to bubble up to parent listeners, call:
  \`event.stopPropagation();\`

**Easy Trick to Remember**

Capturing = Diving down to the bottom of the pool. Bubbling = Air bubbles floating naturally back to the surface.`
    },
    {
      id: 25,
      q: "What is Event Delegation, and why is it a powerful memory optimization technique?",
      a: `**Simple Answer**

Event Delegation is a pattern where you attach **ONE single event listener to a common parent element**, rather than attaching thousands of individual event listeners to each child element. It relies entirely on **Event Bubbling**.

**The Problem**

If you have an e-commerce list with **10,000 product items**, adding an \`onClick\` listener to every single \`<li>\` allocates 10,000 function instances in memory, severely lagging the browser.

**The Solution: Delegate to the Parent \`<ul>\`**

\`\`\`javascript
document.querySelector("#product-list").addEventListener("click", (e) => {
    // Check if the clicked target was a delete button!
    if (e.target.matches(".delete-btn")) {
        const id = e.target.dataset.id;
        deleteProduct(id);
    }
});
\`\`\`

**Benefits**

1. **Memory Conservation**: 1 listener instead of 10,000.
2. **Dynamic Elements**: If new products are added via AJAX later, they automatically have working click handlers without needing re-binding!

**Easy Trick to Remember**

Event Delegation = Having 1 guard at the stadium front gate checking tickets instead of stationing a guard at every single plastic chair.`
    },
    {
      id: 26,
      q: "What is the absolute difference between the `DOMContentLoaded` and `window.onload` events?",
      a: `**Simple Answer**

* **\`DOMContentLoaded\`**: Fires as soon as the **HTML document has been completely parsed and DOM tree built**, without waiting for external stylesheets, images, and subframes to finish loading.
* **\`window.onload\`**: Fires much later, only when the **entire webpage and ALL external resources (images, fonts, stylesheets, iframes)** have completely downloaded.

**Comparison**

| Feature | DOMContentLoaded | window.onload |
|---|---|---|
| Speed | **Fires much faster** | Fires significantly later |
| Waits for images? | ✗ No | ✓ Yes |
| Waits for CSS? | ✗ No | ✓ Yes |
| Primary use | Initializing UI scripts, attaching DOM listeners | Measuring full page load metrics, canvas image ops |

**Best Practice**

Attach your startup JS to \`DOMContentLoaded\` (or put \`<script defer>\` at the bottom of \`<body>\`) so users can interact with your page immediately without waiting for huge hero images to download.

**Easy Trick to Remember**

DOMContentLoaded = The house frame and walls are built (you can walk inside). Window.onload = The furniture is arranged, paintings hung, and lawn mowed.`
    },
    {
      id: 27,
      q: "Explain the difference between Currying and standard function evaluation.",
      a: `**Simple Answer**

* **Standard Evaluation**: Takes all arguments at once: \`add(1, 2, 3)\`.
* **Currying**: Transforms a function that takes multiple arguments into a **chain of nested functions, each taking one single argument at a time**: \`add(1)(2)(3)\`.

**Example**

\`\`\`javascript
// Standard:
const sum = (a, b) => a + b;

// Curried:
const curriedSum = (a) => (b) => a + b;

const addFive = curriedSum(5); // Partial configuration!
console.log(addFive(10)); // 15
console.log(addFive(20)); // 25
\`\`\`

**Why use it?**

1. **Partial Application**: Create reusable helper functions with pre-configured parameters (e.g., custom loggers \`logError("Network timeout")\`).
2. **Functional Composition**: Enables piping outputs from one function directly into another in functional programming pipelines (Lodash / Ramda).

**Easy Trick to Remember**

Currying = An ATM that asks for your PIN, then on the next screen asks for the amount, rather than asking for everything on a single screen.`
    },
    {
      id: 28,
      q: "What is the difference between an Arrow Function and a Regular Function?",
      a: `**Simple Answer**

Arrow functions (ES6 \`() => {}\`) provide a concise syntax, but have fundamental behavioral differences from traditional functions (\`function() {}\`):

**Key Differences**

1. **No \`this\` of their own**: Arrow functions inherit \`this\` lexically from their enclosing scope. Traditional functions bind \`this\` depending on how they are invoked.
2. **No \`arguments\` object**: Arrow functions do not have the legacy \`arguments\` object (use \`...rest\` parameters instead).
3. **Cannot be used as Constructors**: You cannot call \`new MyArrowFunc()\`; it will throw a TypeError!
4. **No \`prototype\` property**: Arrow functions have no \`prototype\` object.

**When NOT to use an Arrow Function**

* Object methods where you need \`this\` to reference the object:
  \`\`\`javascript
  // BROKEN! 'this' points to window/undefined:
  const user = { name: "A", greet: () => console.log(this.name) };
  \`\`\`
* DOM event listeners where you want \`this\` to reference the clicked button.

**Easy Trick to Remember**

Arrow functions are lightweight and lexical; regular functions have full baggage (own this, prototype, arguments).`
    },
    {
      id: 29,
      q: "Explain Debouncing vs. Throttling performance concepts simply.",
      a: `**Simple Answer**

Both techniques limit how frequently a function is allowed to execute in response to high-frequency events (like scrolling, window resizing, or typing):

* **Debouncing**: Waits until the user **STOPS triggering the event for a specified quiet period** before running once. If triggered again before the timer ends, the timer resets!
* **Throttling**: Ensures the function executes **at most once every fixed interval of time** (e.g., once every 200ms), no matter how many hundreds of times the user fires the event.

**Real-Life Analogy**

* **Debounce**: An elevator door. When someone enters, the door waits 5 seconds to close. If another person steps in, the 5-second timer resets! The door only closes after 5 seconds of total silence.
* **Throttle**: A machine gun firing rate or traffic light. It releases one burst every 100ms, no matter how hard you hold the trigger.

**Production Uses**

* Use **Debounce**: Search autocomplete input (wait until user stops typing for 300ms before sending API request).
* Use **Throttle**: Window scroll / resize listeners, infinite scroll position tracking, gaming movement.

**Easy Trick to Remember**

Debounce = "Wait until they are completely finished." Throttle = "At most once every X seconds."`
    },
    {
      id: 30,
      q: "What is the Strict Mode flag, and what specific behaviors does it enforce?",
      a: `**Simple Answer**

Strict Mode (\`"use strict";\`) is an opt-in mode that makes JavaScript **stricter by turning silent mistakes into loud throwing errors and disabling buggy legacy features**.

**Key Enforcements**

1. **Eliminates accidental global variables**: Assigning to an undeclared variable (\`mistypedVar = 10\`) throws a \`ReferenceError\` instead of quietly attaching to \`window\`.
2. **Makes \`this\` in standalone functions \`undefined\`**: In sloppy mode, \`this\` defaulted to \`window\`. In strict mode, it is \`undefined\`, catching errors early.
3. **Prevents duplicate parameter names**: \`function sum(a, a, b)\` throws a syntax error.
4. **Protects read-only properties**: Writing to a non-writable property throws an error instead of silently failing.
5. **Disallows \`with\` statement and \`eval\` scope leaks**.

**Modern Relevance**

All modern ES6 modules (\`import\` / \`export\`) and React components are automatically in Strict Mode by default!

**Easy Trick to Remember**

Strict Mode = Turning on the spelling and grammar checker in your word processor.`
    }
  ]
};
