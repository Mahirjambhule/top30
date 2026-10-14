export const reactData = {
  title: "React",
  description:
    "Master the Virtual DOM, React Fiber, Hooks (useState, useEffect, useMemo, useCallback, useRef), Context, Reconciliation, Concurrent React, and React Server Components.",
  icon: "atom",
  questions: [
    {
      id: 1,
      q: "What is the Virtual DOM, and how does React Fiber improve the rendering process?",
      a: `**Simple Answer**

The **Virtual DOM (VDOM)** is a lightweight JavaScript object representation of the real browser DOM kept in memory. When state changes, React compares the new VDOM with the previous one (**Diffing**) and calculates the exact minimal changes needed before touching the real browser DOM.

**What is React Fiber?**

React Fiber is the complete rewrite of React's core reconciliation engine.
* **Old Engine (Stack Reconciler)**: Synchronous and unpausable. Once it started rendering a huge component tree, it hogged the main thread for 100ms+, causing dropped animation frames and freezing user typing.
* **React Fiber**: **Asynchronous, incremental, and interruptible**. It breaks rendering work into small priority units (Fibers). If a user types into an input box while React is rendering a 1,000-row table, React pauses the table render, handles the typing keystroke immediately (high priority), and resumes the table render later!

**Easy Trick to Remember**

VDOM = An architect's 3D digital model before laying real bricks. React Fiber = A smart construction manager who pauses paint drying to catch a falling beam.`
    },
    {
      id: 2,
      q: "What is the core difference between Functional Components with Hooks and Class Components?",
      a: `**Simple Answer**

* **Class Components (Legacy)**: ES6 classes extending \`React.Component\`. Use \`this.state\`, \`this.setState\`, and verbose lifecycle methods (\`componentDidMount\`, \`componentDidUpdate\`, \`componentWillUnmount\`).
* **Functional Components (Modern)**: Plain JavaScript functions that accept props and return JSX. Use **React Hooks** (\`useState\`, \`useEffect\`) to manage state and side effects.

**Comparison Table**

| Feature | Functional + Hooks | Class Components |
|---|---|---|
| Syntax | Clean, concise function | Verbose ES6 class boilerplate |
| \`this\` keyword | **No \`this\` binding nightmares!** | Constant \`this.bind(this)\` issues |
| Code Reuse | Custom Hooks (clean, composable) | HOCs, Render Props (wrapper hell) |
| Performance | Faster mounting, smaller bundle size | Slightly heavier memory overhead |
| Community Standard | 100% modern standard | Legacy maintenance only |

**Easy Trick to Remember**

Class components = Heavy desktop computer with cables everywhere. Functional components with hooks = Sleek modern smartphone.`
    },
    {
      id: 3,
      q: "How does State differ from Props, and how do they trigger a re-render?",
      a: `**Simple Answer**

* **Props (short for Properties)**: Data passed **DOWN from a parent component to a child**. They are strictly **read-only (immutable)** for the child.
* **State**: Data **owned and managed internally by the component itself**. It is **mutable via its setter function** (\`setState\`).

**How they trigger a re-render**

* Calling \`setState(newVal)\` tells React that internal data changed, scheduling a re-render of that component and all its children.
* When a parent re-renders, it passes new prop values down to its children, causing children to re-render with updated values.

**Real-Life Analogy**

* **Props**: Your DNA or family name handed down by your parents. You cannot change it yourself.
* **State**: Your hairstyle, mood, or wallet cash. You control and change it anytime.

**Easy Trick to Remember**

Props are passed in from outside; State is born inside.`
    },
    {
      id: 4,
      q: "Why can't we modify a state variable directly (e.g., state.count = 5) instead of using setState?",
      a: `**Simple Answer**

Because mutating state directly **does NOT notify React that data has changed**, so React will **NEVER trigger a re-render**, and your UI will remain completely stuck showing old stale data!

**How React Detects Changes**

React uses **Object.is() reference comparison**. When you call \`setCount(5)\`, React sees a new value or new object reference, queues a render update, and updates the DOM.

If you write \`user.age = 25\`, the memory reference to \`user\` remains identical. React thinks nothing changed and skips rendering!

**The Proper Immutable Way**

Always create a new object or array using spread syntax:
\`\`\`javascript
// WRONG:
user.age = 25;

// CORRECT:
setUser(prevUser => ({ ...prevUser, age: 25 }));
\`\`\`

**Easy Trick to Remember**

Mutating state directly is like painting your house while your eyes are closed. You changed the wall, but React never saw it happen.`
    },
    {
      id: 5,
      q: "Explain State Batching in React and why it matters.",
      a: `**Simple Answer**

State Batching is React's performance optimization where **multiple state updates are grouped together into a SINGLE re-render**, rather than re-rendering the component multiple times.

**Example**

\`\`\`javascript
function handleClick() {
    setCount(c => c + 1);
    setFlag(f => !f);
    setName("Alice");
    // React triggers ONLY 1 single re-render here, not 3!
}
\`\`\`

**Automatic Batching in React 18**

* In React 17 and earlier, state updates inside \`setTimeout\`, \`fetch()\` promises, or native event listeners were NOT batched.
* In **React 18+**, **Automatic Batching** applies everywhere across promises, timeouts, and native events!

**Why it matters**

Prevents half-finished UI states and eliminates redundant DOM recalculations.

**Easy Trick to Remember**

State batching = Putting 3 letters into one envelope to mail them together, rather than buying 3 separate postage stamps.`
    },
    {
      id: 6,
      q: "What are the structural rules of React Hooks, and why do they exist?",
      a: `**Simple Answer**

React Hooks have two golden rules:
1. **Only call Hooks at the TOP LEVEL**: Never call hooks inside loops, conditions (\`if\`), or nested functions.
2. **Only call Hooks from React Function Components or Custom Hooks**: Never call them from normal JS functions.

**Why does this rule exist?**

React does **NOT** track hooks by name (it doesn't know you called it \`count\`).
Under the hood, React stores a component's hooks in a **simple linked list / array based on their CALL ORDER**:

\`\`\`text
Call 1: useState(0)      -> Array index 0
Call 2: useEffect(...)   -> Array index 1
Call 3: useState(false)  -> Array index 2
\`\`\`

If you put a hook inside an \`if\` condition that doesn't run on the next render, **the hook order shifts!** Hook #3 suddenly reads the memory slot belonging to Hook #2, completely corrupting state!

**Easy Trick to Remember**

Hooks are like train cars attached in strict sequential order. If you remove a middle car, the entire train derails.`
    },
    {
      id: 7,
      q: "How does the useEffect dependency array work under the hood?",
      a: `**Simple Answer**

\`useEffect(callback, [dependencies])\` runs its callback after the component renders. The dependency array tells React: **"Only re-run this effect if at least one of these values has changed since the last render."**

**The 3 Variants**

1. **No dependency array** (\`useEffect(fn)\`): Runs after **every single render** (rarely desired).
2. **Empty dependency array** (\`useEffect(fn, [])\`): Runs **only once on mount** when the component first appears.
3. **With dependencies** (\`useEffect(fn, [userId, filter])\`): Runs on mount, and re-runs whenever \`userId\` or \`filter\` changes.

**Under the Hood: \`Object.is\` Comparison**

React compares each item in the dependency array to its previous render value using \`Object.is()\`.
*Gotcha*: If you put an un-memoized object or array in dependencies (\`[{}]\`), its reference is brand new on every render, causing the effect to run on every render!

**Easy Trick to Remember**

Dependency array = A watchdog list. The guard only wakes up if someone on the watch list changes their clothes.`
    },
    {
      id: 8,
      q: "Why is a cleanup function inside useEffect critical, and when does it execute?",
      a: `**Simple Answer**

A cleanup function is a function returned from \`useEffect\` that **undoes or cancels side-effects to prevent memory leaks and zombie event listeners**.

**When does it execute?**

1. Right before the component is **unmounted (destroyed)** from the screen.
2. **Before every re-run of the effect** with new dependencies (cleaning up the previous run's mess!).

**Example: Cleaning up a timer or websocket**

\`\`\`javascript
useEffect(() => {
    const timer = setInterval(() => {
        console.log("Tick");
    }, 1000);

    // CRITICAL: Cleanup function!
    return () => clearInterval(timer);
}, []);
\`\`\`

**What happens if you omit it?**

If a user navigates away and comes back 5 times, 5 orphan timers will run simultaneously in the background, consuming CPU and causing memory leaks!

**Easy Trick to Remember**

Cleanup function = Wiping down the kitchen counter before you start cooking the next meal, and cleaning up before leaving the house.`
    },
    {
      id: 9,
      q: "What is the fundamental difference between useMemo and useCallback?",
      a: `**Simple Answer**

Both are performance optimization hooks that cache values between renders based on dependencies:
* **\`useMemo\`**: Caches the **RESULT of a calculation (a value)**.
* **\`useCallback\`**: Caches the **FUNCTION DEFINITION itself (a function reference)**.

**Comparison Code**

\`\`\`javascript
// useMemo caches the computed output number:
const expensiveTotal = useMemo(() => {
    return runHeavyCalculations(items);
}, [items]);

// useCallback caches the function instance so child doesn't re-render:
const handleClick = useCallback(() => {
    console.log("Clicked item:", id);
}, [id]);
\`\`\`

**Relationship**

\`useCallback(fn, deps)\` is just syntactic sugar for \`useMemo(() => fn, deps)\`!

**When to use them**

* Use \`useMemo\`: Expensive calculations (filtering 10,000 items) or preserving referential equality for objects passed as props.
* Use \`useCallback\`: Passing callbacks down to memoized child components wrapped in \`React.memo\`.

**Easy Trick to Remember**

use**Memo** remembers a **value**; use**Callback** remembers a **function**.`
    },
    {
      id: 10,
      q: "What is React.memo, and when should you actually use it?",
      a: `**Simple Answer**

\`React.memo\` is a Higher-Order Component that wraps a functional component, **preventing it from re-rendering if its props have not changed**.

**The Default React Behavior**

By default, when a parent component re-renders, **EVERY child component re-renders automatically**, even if none of the child's props changed!

**How React.memo Optimizes This**

\`\`\`javascript
const ExpensiveChart = React.memo(function ExpensiveChart({ data }) {
    // Will ONLY re-render if 'data' prop reference changes!
    return <svg>...</svg>;
});
\`\`\`

**When should you actually use it?**

* ✓ When a component is heavy/computationally expensive to render.
* ✓ When a component re-renders frequently with the exact same props.
* ✗ Don't wrap tiny components (like a simple button or text span) — the shallow prop comparison overhead often costs more than the render itself!

**Easy Trick to Remember**

\`React.memo\` = A bouncer at the door who checks if your ticket changed before letting you re-enter the room.`
    },
    {
      id: 11,
      q: "Why is using the array index as a 'key' prop dangerous for dynamic lists?",
      a: `**Simple Answer**

Using array index (\`key={index}\`) breaks React's reconciliation diffing algorithm whenever the list is **sorted, filtered, or items are inserted/deleted from the beginning or middle**.

**The Disaster Scenario**

Suppose you have a list of Todo items with input fields: \`[Wash car (0), Buy groceries (1)]\`.
1. You delete "Wash car" (index 0).
2. "Buy groceries" now becomes index 0!
3. React compares keys: *"Item with key=0 still exists, but item with key=1 is gone."*
4. React keeps the existing DOM node for key=0 (including any uncontrolled text you typed into the input!) and deletes key=1!
5. Result: The wrong item gets deleted on screen, and user inputs scramble!

**The Golden Rule**

Always use a **unique, stable identifier** (like database \`item.id\` or UUID) as the key:
\`\`\`javascript
items.map(item => <TodoItem key={item.id} item={item} />)
\`\`\`

**Easy Trick to Remember**

Index is a seat number, not a person's name. If people swap seats, seat #1 still has a person in it, but it's the wrong person.`
    },
    {
      id: 12,
      q: "What is the core purpose of useRef, and how does it differ from useState?",
      a: `**Simple Answer**

\`useRef\` returns a mutable container object with a \`.current\` property that **persists across renders, but modifying it NEVER triggers a re-render**.

**Comparison**

| Feature | useState | useRef |
|---|---|---|
| Triggers Re-render? | **YES** | **NO** (Silent persistence) |
| Read/Write syntax | \`count\` / \`setCount(5)\` | \`ref.current = 5\` |
| Primary use | Data that affects what's drawn on screen | Direct DOM access & storing values between renders silently |

**The Two Primary Use Cases for useRef**

1. **Accessing DOM nodes directly**: Focusing an input, measuring element width, controlling video playback:
   \`\`\`javascript
   const inputRef = useRef(null);
   // <input ref={inputRef} />
   inputRef.current.focus();
   \`\`\`
2. **Storing mutable instance variables**: Storing a timer ID, previous prop values, or render count without causing infinite re-render loops.

**Easy Trick to Remember**

useState is a megaphone that redraws the screen on change; useRef is a secret pocket diary that remembers values silently.`
    },
    {
      id: 13,
      q: "Explain Prop Drilling and how the Context API resolves it.",
      a: `**Simple Answer**

**Prop Drilling** is the painful process of passing props through 5 or 6 layers of intermediate child components that don't even need the data, just to deliver it to a deeply nested component at the bottom of the tree.

**The Context API Solution: A Teleporter**

React Context allows a parent component to provide data to **ANY component in the subtree below it, no matter how deep, without passing props manually through intermediate components**.

\`\`\`javascript
// 1. Create Context
const ThemeContext = createContext("light");

// 2. Provide at the top
<ThemeContext.Provider value="dark">
    <App />
</ThemeContext.Provider>

// 3. Consume anywhere deep down
function DeepChildButton() {
    const theme = useContext(ThemeContext); // Instant access to "dark"!
}
\`\`\`

**Easy Trick to Remember**

Prop drilling = Passing a bucket of water through 10 people in a line. Context API = Installing a direct water tap in the room where it's needed.`
    },
    {
      id: 14,
      q: "What are the performance limitations of the Context API, and when should you use Redux/Zustand?",
      a: `**Simple Answer**

The Context API's major flaw is: **whenever the Context value changes, EVERY component consuming that context re-renders**, even if it only uses a tiny unused property of that context!

**The Problem**

If your context holds \`{ user, cart, theme }\`, updating \`cart\` will forcefully re-render all components that only care about \`theme\`! \`React.memo\` cannot prevent this.

**When to use Context vs. Zustand / Redux**

* **Use Context**: For low-frequency, static updates (Theme, User Auth session, Localization / Language).
* **Use Zustand / Redux Toolkit**:
  - High-frequency updates (Stock prices, real-time chats, shopping cart).
  - Fine-grained state selectors (\`useStore(state => state.cartCount)\` only re-renders when \`cartCount\` changes).
  - Complex middleware, undo/redo history, devtools time-travel.

**Easy Trick to Remember**

Context = Announcing news over the whole school intercom. Zustand/Redux = Texting only the specific student who needs to know.`
    },
    {
      id: 15,
      q: "What is the difference between Controlled and Uncontrolled Components in forms?",
      a: `**Simple Answer**

* **Controlled Component**: The form input value is **completely driven and controlled by React state**. React is the "single source of truth".
* **Uncontrolled Component**: The form input value is **managed natively by the browser DOM itself**. React reads values on-demand using a \`ref\`.

**Comparison Code**

\`\`\`javascript
// Controlled: React knows every keystroke in real-time
<input value={text} onChange={e => setText(e.target.value)} />

// Uncontrolled: DOM holds the value; React reads on submit
const inputRef = useRef();
<input ref={inputRef} />
const handleSubmit = () => alert(inputRef.current.value);
\`\`\`

**When to use which?**

* Use **Controlled**: Instant field validation, disabling submit button based on values, formatted inputs (credit cards).
* Use **Uncontrolled**: Simple forms where you only read values on final submit, file uploads (\`<input type="file" />\` is always uncontrolled in React!).

**Easy Trick to Remember**

Controlled = Driving a car with an autopilot computer. Uncontrolled = Pulling the emergency brake by hand when you arrive.`
    },
    {
      id: 16,
      q: "How does React handle event propagation using Synthetic Events?",
      a: `**Simple Answer**

React does not attach native event listeners to individual DOM elements. Instead, it wraps native browser events in a cross-browser wrapper called **SyntheticEvent** and delegates all events to the root DOM container.

**Why does React do this?**

1. **Cross-Browser Consistency**: Normalizes quirks between Chrome, Safari, Firefox, and older browsers so events behave identically everywhere.
2. **High Performance**: Attaching 10,000 \`onClick\` handlers to 10,000 table cells wastes huge memory. React attaches **ONE single listener at the root** and dispatches SyntheticEvents via event bubbling!

**Key Point**

You still use \`e.stopPropagation()\` and \`e.preventDefault()\` just like native JS, and you can access the raw browser event via \`e.nativeEvent\`.

**Easy Trick to Remember**

SyntheticEvent = A universal electrical adapter that lets your plug work in any country.`
    },
    {
      id: 17,
      q: "What are Higher-Order Components (HOCs), and how do they differ from Custom Hooks?",
      a: `**Simple Answer**

* **Higher-Order Component (HOC)**: A function that **takes a component and returns an enhanced new component** (e.g., \`withAuth(ProfileComponent)\`).
* **Custom Hook**: A function starting with \`use\` (e.g., \`useAuth()\`) that **shares stateful logic inside a component without modifying the component hierarchy**.

**Why Custom Hooks replaced HOCs**

HOCs caused **"Wrapper Hell"** — inspecting the component tree in React DevTools showed 10 nested wrapper layers (\`<withRouter><withTheme><withAuth><Profile /></withAuth></withTheme></withRouter>\`).
Custom Hooks keep the component tree completely flat and eliminate prop collisions!

\`\`\`javascript
// Modern Custom Hook approach: Clean and direct!
function Profile() {
    const { user } = useAuth();
    const { theme } = useTheme();
    return <div>...</div>;
}
\`\`\`

**Easy Trick to Remember**

HOC = Wrapping a gift in 5 gift boxes. Custom Hook = Handing the gift directly to the person.`
    },
    {
      id: 18,
      q: "What is the purpose of React Portal, and when would you use it?",
      a: `**Simple Answer**

\`ReactDOM.createPortal(children, domNode)\` lets you **render a component into a completely different DOM node outside of its parent component's DOM hierarchy**, while keeping React event bubbling intact!

**The Classic Problem: Modals and Tooltips**

You want to display a full-screen Modal dialog from inside a deep card component. But the card's parent has CSS: \`overflow: hidden\` or \`z-index: 1\`.
The modal gets visually chopped off and trapped inside the small card!

**The Solution**

Render the modal directly into \`document.body\` or a dedicated \`<div id="modal-root">\`:
\`\`\`javascript
function Modal({ children }) {
    return createPortal(
        <div className="modal-overlay">{children}</div>,
        document.getElementById("modal-root")
    );
}
\`\`\`

**Key Magic**

Even though the modal lives in \`#modal-root\` in the real HTML DOM, it behaves like a normal child in the React component tree (events still bubble up through the parent component!).

**Easy Trick to Remember**

React Portal = A sci-fi teleportation door. You step through from a basement room and appear instantly in the main city plaza.`
    },
    {
      id: 19,
      q: "What is Code Splitting in React, and how do React.lazy and Suspense achieve it?",
      a: `**Simple Answer**

Code Splitting is the practice of **breaking your giant JavaScript bundle into smaller chunks that are loaded on-demand**, rather than forcing the user to download the entire 10MB web app on the initial page load.

**How React.lazy and Suspense Work**

* **\`React.lazy()\`**: Dynamically imports a component only when it is actually rendered on screen.
* **\`<Suspense>\`**: Wraps the lazy component and displays a fallback spinner while the chunk is downloading over the network.

**Example: Route-Based Splitting**

\`\`\`javascript
import { lazy, Suspense } from 'react';
const AdminDashboard = lazy(() => import('./AdminDashboard'));

function App() {
    return (
        <Suspense fallback={<LoadingSpinner />}>
            <AdminDashboard />
        </Suspense>
    );
}
\`\`\`

**Impact**

Regular users never download the heavy Admin Dashboard code, slashing the initial load time from 4 seconds down to 0.5 seconds!

**Easy Trick to Remember**

Code splitting = Ordering dishes course-by-course at a dinner rather than piling all 20 courses on your plate at once.`
    },
    {
      id: 20,
      q: "What are Error Boundaries, and why must they be class components?",
      a: `**Simple Answer**

An Error Boundary is a React component that **catches JavaScript errors anywhere in its child component tree, logs the error, and displays a graceful fallback UI** instead of letting the entire webpage crash into a blank white screen.

**Why must they be Class Components?**

Because React currently has **no Hooks equivalent** for the two lifecycle methods required for error handling:
1. \`static getDerivedStateFromError(error)\`: Updates state to render fallback UI.
2. \`componentDidCatch(error, errorInfo)\`: Logs error to monitoring services (like Sentry).

**What Error Boundaries DO NOT Catch**

* Errors inside event handlers (use standard \`try/catch\` for clicks!)
* Asynchronous code (e.g., \`setTimeout\`, \`fetch\`)
* Server-Side Rendering errors
* Errors thrown in the Error Boundary itself

**Easy Trick to Remember**

Error Boundary = The circuit breaker in your electrical box. If a bedroom light shorts out, only that room turns off; the rest of the house stays lit.`
    },
    {
      id: 21,
      q: "Explain Concurrent Features in React (useTransition and useDeferredValue).",
      a: `**Simple Answer**

Concurrent React allows React to **interrupt, pause, and prioritize different UI updates** so the browser stays responsive even during heavy rendering.

**The Two Primary Hooks**

1. **\`useTransition()\`**:
   * Marks a state update as **non-urgent (low priority)**.
   * Keeps the UI interactive while rendering heavy components.
   \`\`\`javascript
   const [isPending, startTransition] = useTransition();
   // Keystroke update is urgent; table filter is marked low priority!
   startTransition(() => { setFilteredItems(hugeList); });
   \`\`\`
2. **\`useDeferredValue(value)\`**:
   * Defers updating a non-critical piece of UI until higher-priority work (like typing) finishes.
   * Works like an automatic, concurrent debounce!

**Why it matters**

Eliminates UI stuttering without needing clunky \`setTimeout\` debouncing hacks.

**Easy Trick to Remember**

useTransition = Telling the chef: "Make the customer's cocktail immediately (urgent), but take your time preparing their soup (deferred)."`
    },
    {
      id: 22,
      q: "How does strict mode (`<StrictMode>`) help developers in local development?",
      a: `**Simple Answer**

\`<React.StrictMode>\` is a developer tool that **highlights potential problems in an application by running components and effects twice in development mode**. It has zero impact in production.

**Why does it double-render in development?**

React intentionally **mounts, unmounts, and re-mounts components and effects**:
* It exposes **missing cleanup functions in \`useEffect\`** (e.g., if you forgot to clear a timer or disconnect a websocket, the double-run makes the leak obvious immediately!).
* Flags components with impure renders (components that mutate external variables).
* Warns against deprecated APIs and legacy lifecycle methods.

**Common Developer Confusion**

*"Why is my console.log running twice?"*
Because StrictMode is doing its job! In production build, everything runs strictly once.

**Easy Trick to Remember**

StrictMode = A drill sergeant running a dress rehearsal twice to ensure you know how to pack and unpack your gear properly.`
    },
    {
      id: 23,
      q: "What are the common causes of memory leaks in React, and how do you eliminate them?",
      a: `**Simple Answer**

A memory leak in React happens when a component unmounts from the screen, but **background processes continue running in memory holding references to that component**, preventing the JavaScript Garbage Collector from freeing RAM.

**The Big Three Culprits & Fixes**

1. **Uncleared Timers & Intervals**:
   - *Fix*: Always return \`() => clearInterval(timerId)\` in your \`useEffect\`.
2. **Unsubscribed Event Listeners / WebSockets**:
   - *Fix*: Always call \`window.removeEventListener('resize', handler)\` or \`socket.disconnect()\` in the cleanup function.
3. **Pending Async Promises setting state on unmounted components**:
   - If an API fetch finishes after the user closed the page, calling \`setData()\` leaks memory.
   - *Fix*: Use an \`AbortController\` to cancel network requests on unmount:
   \`\`\`javascript
   useEffect(() => {
       const controller = new AbortController();
       fetch(url, { signal: controller.signal })
           .then(res => res.json())
           .then(data => setData(data));
       return () => controller.abort(); // Cancels fetch on unmount!
   }, [url]);
   \`\`\`

**Easy Trick to Remember**

Every resource you open in \`useEffect\` must have an exit door in its cleanup return.`
    },
    {
      id: 24,
      q: "Explain the difference between Client-Side Rendering (CSR) and Server-Side Rendering (SSR).",
      a: `**Simple Answer**

* **Client-Side Rendering (CSR)**: The server sends an **empty HTML shell** (\`<div id="root"></div>\`) and a big JavaScript bundle. The browser downloads the JS, builds the HTML, and displays the page.
* **Server-Side Rendering (SSR)**: The server runs the React code on every request, generates the **complete, fully-rendered HTML markup**, and streams it to the browser.

**Comparison Table**

| Feature | CSR (Vite, CRA) | SSR (Next.js, Remix) |
|---|---|---|
| Initial Page Load | Slower (blank white screen while JS downloads) | **Fast** (user sees full content instantly) |
| SEO (Search Engines) | Poor (crawlers struggle with client JS) | **Exceptional** (crawlers read complete HTML) |
| Server Workload | Minimal (serves static files) | High (server renders React for every user) |
| Subsequent Navigations | Blazing fast (page transitions are instant) | Fast via client-side routing |

**Easy Trick to Remember**

CSR = Delivering IKEA furniture in flat boxes that you must assemble in your living room. SSR = Delivering a fully assembled, ready-to-use sofa.`
    },
    {
      id: 25,
      q: "What is Hydration in the context of SSR and frameworks like Next.js?",
      a: `**Simple Answer**

Hydration is the process where **the browser downloads the client JavaScript bundle and attaches event listeners (like \`onClick\`) to the pre-rendered HTML sent by the server**, bringing the static page to life.

**The Lifecycle**

1. Server generates static HTML -> User sees buttons and text immediately.
2. The page looks ready, but clicking a button does nothing yet!
3. Client JavaScript finishes downloading.
4. React runs **Hydration**: it reconciles the DOM tree and attaches all event listeners.
5. The page is now fully interactive!

**Hydration Errors**

Happens when server-rendered HTML doesn't match client HTML (e.g., rendering \`new Date().toLocaleTimeString()\` or \`window.innerWidth\` on the server).

**Easy Trick to Remember**

Hydration = Adding water to instant noodles. The noodles were already there; water makes them edible and warm.`
    },
    {
      id: 26,
      q: "How does the useId hook work, and why is it preferred over Math.random()?",
      a: `**Simple Answer**

\`useId()\` generates **unique, stable identifier strings that are guaranteed to match identically between the Server and the Client**, preventing SSR hydration mismatches.

**Why Math.random() fails in SSR**

If you write \`const id = Math.random()\`:
* The server generates: \`id="0.48291"\`.
* The client re-renders and generates: \`id="0.91823"\`.
* React screams with a **Hydration Mismatch Error** because the HTML attribute changed!

**Primary Use Case: Accessibility (a11y)**

Linking form labels to inputs:
\`\`\`javascript
function EmailField() {
    const id = useId();
    return (
        <div>
            <label htmlFor={id}>Email:</label>
            <input id={id} type="email" />
        </div>
    );
}
\`\`\`

**Easy Trick to Remember**

\`useId\` = A synchronized barcode scanner that prints the exact same badge on both server and client.`
    },
    {
      id: 27,
      q: "What is the custom hook abstraction pattern, and why is it valuable?",
      a: `**Simple Answer**

A Custom Hook is a JavaScript function whose name starts with \`use\` and that **can call other React Hooks**. It allows you to extract and reuse stateful logic across multiple components without duplicating code.

**Example: Reusable \`useWindowSize\` Hook**

\`\`\`javascript
function useWindowSize() {
    const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });

    useEffect(() => {
        const handleResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return size;
}
\`\`\`

**Why is it valuable?**

1. **Separation of Concerns**: UI components focus purely on rendering JSX; custom hooks handle data fetching, timers, and storage.
2. **Reusability**: 20 components can call \`const size = useWindowSize()\` without copying 15 lines of listener boilerplate.
3. **Easy Testing**: Business logic can be tested in isolation.

**Easy Trick to Remember**

Custom Hook = Packaging a set of plumbing tools into a portable briefcase you can carry into any bathroom.`
    },
    {
      id: 28,
      q: "How can you optimize a React app that handles massive, rapid data streaming?",
      a: `**Simple Answer**

When data streams in at 60 updates per second (e.g., crypto price tickers, live telemetry, financial order books), standard React rendering will choke and freeze the browser.

**The Top Optimization Strategies**

1. **Windowing / Virtualization (react-window / tanstack-virtual)**:
   - Only render the 20 rows visible in the viewport, destroying rows as they scroll off screen. Can render 100,000 items with zero lag!
2. **Throttle / Buffer State Updates**:
   - Buffer streaming socket messages in a ref and only flush to state once every 100ms.
3. **Canvas / WebGL Rendering**:
   - For ultra-dense live charts (10,000 points/sec), bypass the DOM completely and draw to an HTML5 \`<canvas>\`.
4. **Isolate Component Subtrees**:
   - Move the rapidly changing ticker to its own leaf component so the rest of the dashboard doesn't re-render.

**Easy Trick to Remember**

Virtualization = Looking at the horizon through a picture frame. You only paint what fits inside the frame.`
    },
    {
      id: 29,
      q: "What is React's Reconciliation algorithm, and what is its time complexity?",
      a: `**Simple Answer**

Reconciliation is the diffing algorithm React uses to **compare two Virtual DOM trees and calculate the minimum number of modifications needed to update the real DOM**.

**The Time Complexity: O(n)**

Finding the mathematically optimal difference between two arbitrary trees takes **O(n³)** time (comparing 1,000 elements would take 1 billion operations!).
React solves this in **O(n) linear time** using two simple heuristic assumptions:

1. **Different Element Types produce different trees**: If a \`<div>\` changes to a \`<span>\`, React doesn't bother diffing; it destroys the entire old subtree and builds a new one from scratch.
2. **The \`key\` prop identifies stable children**: In lists, React uses the \`key\` prop to instantly recognize which elements were inserted, removed, or moved.

**Easy Trick to Remember**

Reconciliation = A smart editor who scans paragraph by paragraph rather than checking every single letter in the book.`
    },
    {
      id: 30,
      q: "What are Server Components (RSC), and how do they differ from Client Components?",
      a: `**Simple Answer**

React Server Components (RSC) are components that **execute EXCLUSIVELY on the server and NEVER send their JavaScript code to the client browser**.

**Comparison**

| Feature | Server Components (Default in Next.js App Router) | Client Components (\`'use client'\`) |
|---|---|---|
| Where it executes | Strictly on the Server | Server during SSR, then Client browser |
| Bundle Size Impact | **Zero KB of JavaScript sent to browser!** | Adds to client JavaScript bundle |
| Access to Backend | Direct access to DB, file system, internal microservices | Must make API network fetch |
| Interactivity | ✗ No \`useState\`, \`useEffect\`, or \`onClick\` | ✓ Full access to state, hooks, click listeners |

**The Perfect Architecture**

Use **Server Components for 90% of your app** (data fetching, layout, static text) to keep client JS tiny, and sprinkle small **Client Components** at the leaves where user interactivity is needed (buttons, search inputs, modal toggles).

**Easy Trick to Remember**

Server Components = Baking the pizza in the restaurant oven. Client Components = The customer adding extra chili flakes at their table.`
    }
  ]
};
