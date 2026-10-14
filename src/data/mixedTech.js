export const mixedTechData = {
  title: "Core Engineering Deck",
  description:
    "Master cross-disciplinary technical interview concepts spanning Java JVM internals, Redux Toolkit, WebSockets & Socket.io, browser rendering engines, web storage, and algorithms.",
  icon: "zap",
  questions: [
    {
      id: 1,
      q: "How does the Java Virtual Machine (JVM) manage memory architecture?",
      a: `**Simple Answer**

The JVM divides memory into five distinct runtime data areas, with the two primary ones being the **Stack** and the **Heap**:

* **Heap Memory**: Shared across all threads. Stores **all instantiated objects and instance variables**. Managed automatically by the Garbage Collector.
* **Stack Memory**: Private to each thread. Stores **primitive local variables and method call execution frames (LIFO)**. Very fast; cleaned up automatically when methods return.
* **Method Area (Metaspace)**: Stores class bytecode, method data, static variables, and runtime constant pools.
* **Program Counter (PC) Register**: Stores memory address of the current JVM instruction executing.
* **Native Method Stack**: For C/C++ native code executed via JNI.

**Easy Trick to Remember**

Stack = Your personal notepad for active calculations (automatic cleanup). Heap = The communal storage warehouse where all furniture (objects) sits.`
    },
    {
      id: 2,
      q: "What is the concrete difference between String, StringBuilder, and StringBuffer?",
      a: `**Simple Answer**

All three handle text in Java, but their mutability and thread-safety are completely different:

* **\`String\`**: **IMMUTABLE**. Modifying a string creates a brand-new object in the String Constant Pool. Slower for frequent concatenation.
* **\`StringBuilder\`**: **MUTABLE and NOT thread-safe**. Modifies characters in-place without creating new objects. **Blazingly fast**! (Default choice for single-threaded string manipulation).
* **\`StringBuffer\`**: **MUTABLE and THREAD-SAFE**. All public methods are synchronized with mutex locks. Slower than StringBuilder due to thread locking overhead.

**Comparison Table**

| Feature | String | StringBuilder | StringBuffer |
|---|:---:|:---:|:---:|
| Mutability | Immutable | Mutable | Mutable |
| Thread-Safe? | Yes (inherent) | ✗ No | ✓ Yes (Synchronized) |
| Speed | Slow for loops | **Fastest** | Slower (locking overhead) |

**Easy Trick to Remember**

String = Carved in stone. StringBuilder = Fast pencil sketch on paper. StringBuffer = Passing the pencil safely between coworkers one at a time.`
    },
    {
      id: 3,
      q: "How does the HashMap work under the hood in Java?",
      a: `**Simple Answer**

Java's \`HashMap\` is an array of buckets that uses **Hashing and Separate Chaining** to store key-value pairs in average **O(1)** time.

**How it works step-by-step**

1. You call \`map.put(key, value)\`.
2. Calculates hash code: \`hash = key.hashCode()\`.
3. Determines bucket index: \`index = hash & (n - 1)\`.
4. If the bucket is empty, saves the node there.
5. **Collision Handling**: If already occupied, appends to a **Linked List** in that bucket.
6. **Java 8 Treeification Upgrade**: If a single bucket's linked list grows to **8 or more elements**, Java automatically converts the linked list into a balanced **Red-Black Tree**, preventing worst-case degradation from O(n) down to **O(log n)**!

**Contract**

If two objects are equal (\`equals() == true\`), they **MUST produce the exact same \`hashCode()\`**!

**Easy Trick to Remember**

HashMap = Sorting mail into numbered cubbies using zip codes. If a cubby gets crowded, it organizes into a mini file tree.`
    },
    {
      id: 4,
      q: "What is the difference between fail-fast and fail-safe iterators?",
      a: `**Simple Answer**

* **Fail-Fast (Default Collections - \`ArrayList\`, \`HashMap\`)**: Operates directly on the underlying data. If the collection is structurally modified (item added/removed) while iterating, it **immediately throws \`ConcurrentModificationException\`**!
* **Fail-Safe (Concurrent Collections - \`CopyOnWriteArrayList\`, \`ConcurrentHashMap\`)**: Operates on a **clone or snapshot copy of the data**. You can modify the collection while iterating without throwing any exceptions!

**How Fail-Fast Detects Changes**

It checks an internal counter: \`modCount\`. If \`expectedModCount != modCount\` during \`iterator.next()\`, it fails fast immediately to prevent silent data corruption!

**Easy Trick to Remember**

Fail-Fast = A teacher who shouts and stops class if anyone speaks out of turn. Fail-Safe = Reading a photocopy of the whiteboard so live writing doesn't interrupt your reading.`
    },
    {
      id: 5,
      q: "Explain Garbage Collection in Java and the difference between Minor GC and Major GC.",
      a: `**Simple Answer**

Java's Garbage Collector (GC) automatically scans Heap memory, identifies unreferenced objects, and frees their RAM.

**Generational Heap Breakdown**

Heap is divided into **Young Generation** (Eden + 2 Survivor spaces \`S0/S1\`) and **Old Generation (Tenured)** based on the Weak Generational Hypothesis (most objects die young!).

* **Minor GC**:
  - Cleans **only the Young Generation**.
  - Blazingly fast (~10ms).
  - Surviving objects are promoted from Eden to Survivor, and eventually to the Old Generation after surviving multiple cycles.
* **Major GC (Full GC)**:
  - Cleans the **Old Generation (and often the entire heap)**.
  - Triggers a **"Stop-The-World" (STW) pause**, temporarily freezing all application threads.
  - Slower and computationally expensive.

**Modern Collectors**

G1 GC, ZGC, Shenandoah minimize pause times to under 1 millisecond.

**Easy Trick to Remember**

Minor GC = Taking out the kitchen trash daily. Major GC = Annual whole-house spring cleaning where the family must step outside.`
    },
    {
      id: 6,
      q: "What is the functional purpose of Java's Reflection API?",
      a: `**Simple Answer**

Reflection is a runtime superpower that allows Java code to **inspect, analyze, and modify the internal structure of classes, methods, constructors, and private fields dynamically while the program is running**.

**What it can do**

* Inspect class names and annotations at runtime: \`clazz.getAnnotations()\`
* Invoke methods dynamically by string name: \`method.invoke(target, args)\`
* Bypass \`private\` access modifiers to inspect or write hidden fields: \`field.setAccessible(true)\`!

**Why does it matter?**

Almost every major Java framework relies entirely on Reflection:
* **Spring Framework**: Powers \`@Autowired\` Dependency Injection and \`@RestController\` routing.
* **Hibernate / JPA**: Maps database rows to private class fields without needing public setters.
* **JUnit**: Automatically finds and runs methods marked with \`@Test\`.

**Trade-Off**

Slower performance (bypasses JVM JIT compiler optimizations) and breaks encapsulation security.

**Easy Trick to Remember**

Reflection = Looking into an X-ray mirror to inspect and touch internal organs at runtime.`
    },
    {
      id: 7,
      q: "Why should we use Redux Toolkit over standard traditional Redux?",
      a: `**Simple Answer**

Traditional legacy Redux was notorious for **exhausting boilerplate code**: creating separate action types, action creator functions, switch-case reducers, and manual immutable spread operators (\`{ ...state, user: { ...state.user } }\`).

**Redux Toolkit (RTK) fixes everything:**

1. **80% Less Code**: Replaces action types, creators, and reducers with **\`createSlice()\`** in one clean block.
2. **Built-in Immer**: Write direct mutable-looking code (\`state.count += 1\`) while Immer safely converts it to immutable updates behind the scenes!
3. **Batteries Included**: Pre-configured with **Redux Thunk** for async actions and Redux DevTools enabled out-of-the-box.
4. **RTK Query**: Built-in data fetching and caching layer that eliminates the need for manual API loading spinners.

**Easy Trick to Remember**

Traditional Redux = Assembling a car by hand from 500 loose bolts. Redux Toolkit = Driving a pre-assembled luxury sports car off the lot.`
    },
    {
      id: 8,
      q: "How does Redux Toolkit allow mutable-looking state code without breaking immutability rules?",
      a: `**Simple Answer**

Redux Toolkit uses the **Immer.js** library under the hood inside \`createSlice\`.

**How Immer Works (The Proxy Draft)**

1. Immer wraps your state in a JavaScript **Proxy object called the "Draft"**.
2. You write natural, direct mutations on the draft:
   \`\`\`javascript
   state.todos.push({ id: 1, text: "Buy milk" });
   state.user.profile.age = 25;
   \`\`\`
3. Immer intercepts all property writes and **records a patch log of the changes**.
4. Once the reducer finishes, Immer produces a **brand-new, deeply cloned immutable state object** containing the changes, leaving the original state completely untouched!

**The Golden Rule**

Only mutate state inside RTK's \`createSlice\`! Mutating state outside of Immer will cause bugs.

**Easy Trick to Remember**

Immer gives you a temporary dry-erase copy of the document to scribble on, then produces a fresh clean printed page with your edits.`
    },
    {
      id: 9,
      q: "What is a Slice in Redux Toolkit, and what components does it generate?",
      a: `**Simple Answer**

A **Slice** is a single module that encapsulates the **initial state, reducer functions, and action creators** for one specific feature of your application (e.g., \`authSlice\`, \`cartSlice\`).

**What \`createSlice\` Generates Automatically**

When you write a slice:
\`\`\`javascript
const counterSlice = createSlice({
    name: 'counter',
    initialState: { value: 0 },
    reducers: {
        increment: (state) => { state.value += 1; },
        addAmount: (state, action) => { state.value += action.payload; }
    }
});
\`\`\`

It automatically generates:
1. **The Reducer Function**: \`counterSlice.reducer\` (to mount into your store).
2. **Action Creators**: \`counterSlice.actions.increment()\` and \`counterSlice.actions.addAmount(5)\`.
3. **Action Type Strings**: Automatically names them \`'counter/increment'\` and \`'counter/addAmount'\`!

**Easy Trick to Remember**

A Slice = A single slice of the global state pizza, containing its own ingredients and action tools.`
    },
    {
      id: 10,
      q: "What is createAsyncThunk, and how do extraReducers process asynchronous data cycles?",
      a: `**Simple Answer**

\`createAsyncThunk\` is RTK's standard tool for handling **asynchronous API requests** (like fetching users from a server).

**The 3 Automatic Lifecycle Actions**

When you create a thunk:
\`\`\`javascript
export const fetchUser = createAsyncThunk('users/fetch', async (userId) => {
    const res = await axios.get(\`/api/users/\${userId}\`);
    return res.data; // Becomes action.payload in fulfilled!
});
\`\`\`

It automatically generates 3 promise action types:
* \`fetchUser.pending\`: API call started -> set \`isLoading = true\`
* \`fetchUser.fulfilled\`: API call succeeded -> set \`data = action.payload\`, \`isLoading = false\`
* \`fetchUser.rejected\`: API call failed -> set \`error = action.error\`, \`isLoading = false\`

You handle these inside your slice's **\`extraReducers\` builder callback**!

**Easy Trick to Remember**

createAsyncThunk = An assistant you send to pick up dry cleaning. They tell you when they leave (pending), when they return with clothes (fulfilled), or if the shop was closed (rejected).`
    },
    {
      id: 11,
      q: "Why are Selectors critical in RTK, and how does createSelector optimize performance?",
      a: `**Simple Answer**

A **Selector** is a pure function that reads and extracts specific pieces of data from the Redux store (\`useSelector(state => state.cart.items)\`).

**Why \`createSelector\` (Reselect) is Critical**

Without memoization, if a selector performs filtering or mapping (\`state.items.filter(i => i.active)\`), it returns a **brand-new array reference on EVERY re-render or unrelated state change**, forcing the React component to re-render needlessly!

**Memoized Selectors**

\`\`\`javascript
export const selectActiveItems = createSelector(
    [(state) => state.items], // Input selector
    (items) => items.filter(i => i.active) // Result function (only runs if items changed!)
);
\`\`\`

\`createSelector\` caches the result. If \`state.items\` hasn't changed, it returns the **exact cached array reference in 0ms**, completely preventing unnecessary React re-renders!

**Easy Trick to Remember**

Memoized selector = An executive assistant who keeps the filtered report in a folder and only recalculates it when new quarterly data arrives.`
    },
    {
      id: 12,
      q: "Explain RTK Query and how it improves caching compared to standard thunks.",
      a: `**Simple Answer**

RTK Query is an advanced **data fetching and caching tool** built directly into Redux Toolkit, eliminating the need to write thunks, reducers, and loading booleans for API calls.

**How it Improves on Thunks**

* **Zero Boilerplate**: Define an endpoint, and RTK Query auto-generates custom React hooks like \`useGetPostsQuery()\`!
* **Automated De-duplication**: If 3 components on the same screen call \`useGetPostsQuery()\`, RTK Query sends **ONE single network request** and shares the data among all three!
* **Smart Cache Invalidation (Tags)**: Stamping data with tags (\`providesTags: ['Post']\`) means calling an \`addPost\` mutation automatically invalidates the \`Post\` tag, triggering a background refetch and updating the UI automatically!

**Easy Trick to Remember**

Thunks = Manually carrying buckets of water from the well. RTK Query = Automatic indoor plumbing with hot and cold taps.`
    },
    {
      id: 13,
      q: "What is the structural difference between HTTP Polling and WebSockets?",
      a: `**Simple Answer**

* **HTTP Polling (Request-Response)**: Unidirectional. The client opens a TCP connection, sends an HTTP request, receives response, and closes connection. To stay updated, client must poll every 2 seconds. Wasteful header overhead and latency!
* **WebSockets**: **Persistent, Bi-directional, Full-Duplex TCP connection**. Created via an initial HTTP Upgrade handshake. Both client and server can send real-time binary or text frames to each other at any microsecond with only **2 bytes of overhead**!

**Comparison Table**

| Feature | HTTP Polling | WebSockets |
|---|---|---|
| Direction | Client -> Server only | **Bidirectional** (Both can initiate) |
| Connection | Ephemeral (opens/closes) | **Persistent** (stays open for hours) |
| Latency | High (interval lag) | **Real-time (< 5ms)** |
| Header Overhead | 500-1000 bytes per poll | 2 to 6 bytes per frame |

**Easy Trick to Remember**

Polling = Calling someone on the phone every 10 seconds: "Any news?" WebSockets = Staying on an open speakerphone line.`
    },
    {
      id: 14,
      q: "What value does Socket.io add on top of raw native WebSockets?",
      a: `**Simple Answer**

Socket.io is **NOT just a WebSocket implementation**; it is a full-featured real-time framework built on top of WebSockets with essential enterprise fallbacks and abstractions:

**Value Added by Socket.io**

1. **Automatic HTTP Long-Polling Fallback**: If a corporate proxy or firewall blocks native WebSockets, Socket.io seamlessly degrades to HTTP long-polling so the app never breaks!
2. **Automatic Reconnection**: If user drives through a tunnel and disconnects, Socket.io retries with exponential backoff and automatically reconnects.
3. **Rooms & Namespaces**: Built-in broadcast scoping (\`io.to("room-123").emit(...)\`).
4. **Packet Buffering & Acknowledgments**: Buffers messages while disconnected and supports client callbacks upon message receipt.

**Easy Trick to Remember**

Native WebSocket is a bare telephone wire; Socket.io is a modern smartphone with auto-redial, contact groups, and cellular backup.`
    },
    {
      id: 15,
      q: "Explain Socket.io connection mechanics and the role of Engine.io.",
      a: `**Simple Answer**

**Engine.io** is the underlying engine responsible for establishing and maintaining the physical network connection for Socket.io.

**The Upgrade Dance**

1. Socket.io does NOT start with a WebSocket!
2. **Step 1: HTTP Long-Polling**: It begins with standard HTTP long-polling requests (\`GET /socket.io/?EIO=4&transport=polling\`). This guarantees the connection works immediately, even behind strict corporate firewalls.
3. **Step 2: Probing WebSocket**: In the background, Engine.io sends a WebSocket probe to test if WebSockets are supported.
4. **Step 3: Protocol Upgrade**: If the probe succeeds, Engine.io pauses HTTP polling and **upgrades the connection to a persistent WebSocket**!

**Easy Trick to Remember**

Engine.io builds the bridge (starts walking on planks, then builds a highway); Socket.io drives the sports cars across the bridge.`
    },
    {
      id: 16,
      q: "What is the difference between socket.emit(), socket.broadcast.emit(), and io.emit()?",
      a: `**Simple Answer**

These are the three primary broadcasting scopes in Socket.io:

* **\`socket.emit('event', data)\`**: Sends the message **ONLY to the specific client** who sent the request.
* **\`socket.broadcast.emit('event', data)\`**: Sends the message to **EVERYONE ELSE connected, EXCEPT the sender**.
* **\`io.emit('event', data)\`**: Broadcasts the message to **EVERY SINGLE CONNECTED CLIENT (including the sender)**.

**Room Variant**

* \`io.to("room1").emit(...)\`: Sends to all members of room 1.
* \`socket.to("room1").emit(...)\`: Sends to all members of room 1 *except the sender*.

**Easy Trick to Remember**

\`socket.emit\` = Whispering back to the person who spoke. \`broadcast.emit\` = Announcing to everyone else in the room: "Look what they just did!" \`io.emit\` = The school-wide PA loudspeaker.`
    },
    {
      id: 17,
      q: "How do Rooms work in Socket.io, and are they saved to a database?",
      a: `**Simple Answer**

A **Room** in Socket.io is an **in-memory grouping channel that you can assign sockets to for targeted broadcasting** (e.g., chat room channels, document collaborative editing).

**Are they saved to a database?**

**NO!** Rooms exist **purely in server RAM (inside memory adapter maps)**.
* Sockets join: \`socket.join("room-42")\`.
* Sockets leave: \`socket.leave("room-42")\`.
* When a socket disconnects, Socket.io automatically purges it from all rooms in memory.
* If the server restarts, all rooms vanish from memory (users must re-join rooms upon reconnecting).

**Easy Trick to Remember**

A Room in Socket.io is like a huddle on a sports field. It exists as long as people are standing together; when they walk off the field, the huddle dissolves.`
    },
    {
      id: 18,
      q: "How do you scale Socket.io horizontally across multiple servers using a Redis Adapter?",
      a: `**Simple Answer**

**The Problem**: If User Alice connects to Server 1 and User Bob connects to Server 2, Server 1 cannot emit a message to Bob because Bob's WebSocket socket lives in Server 2's RAM!

**The Solution: Socket.io Redis Adapter (Pub/Sub)**

1. Mount the **\`@socket.io/redis-adapter\`** on all server instances.
2. All servers connect to a shared Redis cluster.
3. When Server 1 runs \`io.emit("message", data)\`:
   - It sends the message to its own local clients.
   - It publishes the message to a **Redis Pub/Sub channel**.
4. Server 2 hears the Redis broadcast and immediately forwards the message to Bob!
5. All users across all servers receive the broadcast in real-time!

**Sticky Sessions Requirement**

Ensure your external load balancer (Nginx / ALB) enables **Sticky Sessions (Cookie affinity)** so HTTP polling handshake requests consistently hit the same server during connection setup!

**Easy Trick to Remember**

Redis Adapter = A shared intercom connecting different floors of an office building so announcements on Floor 1 echo across Floor 2.`
    },
    {
      id: 19,
      q: "Break down the Critical Rendering Path (CRP) of a web browser step-by-step.",
      a: `**Simple Answer**

The Critical Rendering Path is the sequential 5-step process the browser engine performs to convert raw HTML, CSS, and JavaScript into physical colored pixels on screen:

1. **DOM Tree Creation**: Browser parses HTML bytes into tokens, nodes, and builds the **Document Object Model (DOM)**.
2. **CSSOM Tree Creation**: Browser parses CSS stylesheets and builds the **CSS Object Model (CSSOM)**.
3. **Render Tree Assembly**: Combines DOM and CSSOM, filtering out invisible nodes (\`display: none\` is excluded; \`visibility: hidden\` is included!).
4. **Layout (Reflow)**: Calculates the **exact geometry, coordinates, and pixel dimensions** of every box on screen.
5. **Paint & Composite**: Fills in visible pixels (colors, borders, text, shadows) and flattens GPU layers onto the screen.

**Easy Trick to Remember**

1. Build skeleton (DOM). 2. Add clothing specs (CSSOM). 3. Dress the mannequin (Render Tree). 4. Position on stage (Layout). 5. Turn on spotlight and paint (Paint).`
    },
    {
      id: 20,
      q: "What is the difference between Browser Reflow (Layout) and Repaint, and how do you optimize them?",
      a: `**Simple Answer**

* **Reflow (Layout)**: The browser recalculates the **physical geometry, position, and dimensions** of elements on the page. Extremely computationally heavy because shifting one element can trigger reflow on its parents and siblings!
* **Repaint**: Occurs when visual appearance changes (like \`color\`, \`background-color\`, \`visibility\`), but **geometry and layout remain identical**. Faster than reflow, but still uses CPU.

**What Triggers Reflow?**

Changing \`width\`, \`height\`, \`font-size\`, \`margin\`, or reading geometry properties (\`offsetHeight\`, \`getBoundingClientRect()\`).

**How to Optimize**

* Use **\`transform\` (\`translate3d\`) and \`opacity\`** for animations! They bypass both Reflow AND Repaint and run directly on the **GPU Compositor thread** at 60 FPS!
* Batch DOM reads and writes; avoid layout thrashing.

**Easy Trick to Remember**

Reflow = Moving furniture around the room. Repaint = Repainting the wall color without moving any furniture.`
    },
    {
      id: 21,
      q: "Explain the Browser Event Loop and the difference between Microtasks and Macrotasks.",
      a: `**Simple Answer**

The Browser Event Loop coordinates the single JavaScript thread, ensuring async tasks and rendering run smoothly:

**The Queue Hierarchy**

1. **Call Stack**: Synchronous code executes first.
2. **Microtask Queue (VIP Priority)**: \`Promise.then()\`, \`MutationObserver\`, \`queueMicrotask()\`. The event loop drains **100% of all microtasks** before doing anything else!
3. **Render Pipeline**: Browser checks if a screen repaint is needed (typically every 16.6ms for 60Hz displays). Runs \`requestAnimationFrame()\`.
4. **Macrotask Queue (Task Queue)**: \`setTimeout()\`, \`setInterval()\`, I/O, UI click events. The event loop picks **EXACTLY ONE macrotask**, executes it, and immediately loops back to check microtasks and rendering!

**Easy Trick to Remember**

Microtasks are VIP first-class passengers who board immediately; Macrotasks wait in the general queue one-by-one between flights.`
    },
    {
      id: 22,
      q: "What is the concrete difference between localStorage, sessionStorage, and Cookies?",
      a: `**Simple Answer**

All three store data in the browser, but their lifespan, capacity, and server transmission differ completely:

**Comparison Table**

| Feature | localStorage | sessionStorage | Cookies (\`document.cookie\`) |
|---|---|---|---|
| Storage Limit | ~**5 MB - 10 MB** | ~**5 MB** | Tiny (**4 KB**) |
| Lifespan | **Forever** (until explicitly cleared) | **Tab Session** (cleared when tab closes) | Configured via \`Expires\` / \`Max-Age\` |
| Sent to Server? | ✗ No (Client only) | ✗ No (Client only) | **✓ Sent automatically on EVERY HTTP request**! |
| Security | Vulnerable to XSS | Vulnerable to XSS | Immune to XSS with **\`HttpOnly\`** flag! |

**When to use which?**

* Use **localStorage**: UI preferences (dark mode toggle, cached draft text).
* Use **sessionStorage**: Single-tab form wizard state, transient checkout steps.
* Use **HttpOnly Cookies**: Authentication session tokens and refresh tokens!

**Easy Trick to Remember**

Cookies = Small travel badges shown to the server on every border crossing. LocalStorage = A personal storage chest in your home.`
    },
    {
      id: 23,
      q: "How do script attributes async and defer alter browser parsing workflows?",
      a: `**Simple Answer**

By default, \`<script src="...">\` blocks the HTML parser: the browser stops dead in its tracks, downloads the script, executes it, and only then resumes building the DOM!

* **\`async\`**: Downloads the script in the background asynchronously without pausing HTML parsing. **Executes IMMEDIATELY the moment it finishes downloading**, interrupting HTML parsing. Scripts execute in random arrival order! (Best for: independent third-party trackers like Google Analytics).
* **\`defer\` (Best Practice for Apps)**: Downloads the script asynchronously in the background. **Postpones execution until the entire HTML document is completely parsed**, right before \`DOMContentLoaded\`. Preserves the exact execution order written in HTML!

**Easy Trick to Remember**

Default = Traffic stops while roadwork is done. Async = Drops in whenever it arrives. Defer = Polite guest who waits until dinner is served before speaking.`
    },
    {
      id: 24,
      q: "What is Same-Site Cookie protection, and how do Lax, Strict, and None variants work?",
      a: `**Simple Answer**

The \`SameSite\` cookie attribute controls whether cookies are sent along with **cross-site requests**, providing powerful defense against **Cross-Site Request Forgery (CSRF)** attacks!

**The 3 Variants**

1. **\`SameSite=Strict\`**: The cookie is **NEVER sent in any cross-site request**, even if the user clicks a legitimate link from an email or external website! (Max security; e.g., bank transfer endpoints).
2. **\`SameSite=Lax\` (Modern Browser Default)**: Cookie is withheld on cross-site subrequests (like images or \`POST\` requests), but **IS sent when a user follows a top-level link navigate (\`GET\`)** from an external site.
3. **\`SameSite=None\`**: Cookies are sent on all cross-site requests. Requires the **\`Secure\`** flag (HTTPS only).

**Easy Trick to Remember**

Strict = Never leave the house. Lax = Only leave the house if walking through the front door link. None = Open to the public.`
    },
    {
      id: 25,
      q: "Explain Big O Notation simply and rank the core complexity classes.",
      a: `**Simple Answer**

Big O Notation measures **how an algorithm's execution time or memory space scales as the input size (\`n\`) grows toward infinity**, ignoring hardware differences.

**Core Complexity Classes (Fastest to Slowest)**

1. **O(1) - Constant**: Instant lookup (HashMap key lookup, array index).
2. **O(log n) - Logarithmic**: Cuts problem in half every step (Binary Search).
3. **O(n) - Linear**: Scales proportionally with size (Single \`for\` loop).
4. **O(n log n) - Linearithmic**: Standard efficient sorting (MergeSort, QuickSort).
5. **O(n²) - Quadratic**: Nested loops (Bubble Sort, brute-force pair comparisons).
6. **O(2ⁿ) - Exponential**: Recursive subsets, brute-force password cracking.
7. **O(n!) - Factorial**: Permutations, Traveling Salesperson brute force.

**Easy Trick to Remember**

O(1) is a light switch. O(n) is walking a line of switches. O(n²) is comparing every switch to every other switch.`
    },
    {
      id: 26,
      q: "What is the mechanical difference between a Stack and a Queue data structure?",
      a: `**Simple Answer**

* **Stack**: **LIFO (Last In, First Out)**. The newest item added is the first one removed.
  - Operations: \`push()\` and \`pop()\` (both O(1)).
  - Uses: Browser back button, undo/redo, call stack memory, syntax matching \`({[]})\`.
* **Queue**: **FIFO (First In, First Out)**. The oldest item waiting in line is the first one removed.
  - Operations: \`enqueue()\` and \`dequeue()\` (both O(1)).
  - Uses: Print spooler, message queues (RabbitMQ), Breadth-First Search (BFS).

**Easy Trick to Remember**

Stack = Pringles can (eat top chip first). Queue = Drive-thru car line (first car in gets food first).`
    },
    {
      id: 27,
      q: "How does Binary Search work, and what is its strict structural prerequisite?",
      a: `**Simple Answer**

Binary Search finds a target value by inspecting the middle element and **discarding half of the remaining search space every turn in O(log n) time**.

**The Strict Prerequisite**

> The array **MUST BE SORTED**! If the array is unsorted, Binary Search fails completely.

**The Loop**

1. Set \`low = 0\`, \`high = n - 1\`.
2. \`mid = (low + high) // 2\`.
3. If \`arr[mid] == target\`, found!
4. If \`arr[mid] < target\`, search right: \`low = mid + 1\`.
5. Else search left: \`high = mid - 1\`.

**Easy Trick to Remember**

Binary search = Finding a name in a physical phonebook by opening to the middle and checking if the letter is before or after.`
    },
    {
      id: 28,
      q: "What is the difference between a Graph and a Tree data structure?",
      a: `**Simple Answer**

A Tree is simply a **restricted subset of a Graph**. Specifically, a tree is an undirected, connected graph with **NO CYCLES (no loops)** and exactly **one root node**.

**Comparison**

| Feature | Tree | Graph |
|---|---|---|
| Root Node | Exactly 1 root | No root concept |
| Cycles | **Forbidden (0 cycles)** | Permitted (can have loops) |
| Edges vs Nodes | Exactly \`N - 1\` edges for N nodes | Any number of edges |
| Paths | Exactly 1 unique path between any two nodes | Can have multiple paths between two nodes |

**Easy Trick to Remember**

Every tree is a graph, but a graph with a loop is disqualified from being a tree.`
    },
    {
      id: 29,
      q: "Explain the difference between Breadth-First Search (BFS) and Depth-First Search (DFS).",
      a: `**Simple Answer**

* **BFS (Breadth-First)**: Explores **level-by-level**, visiting all immediate neighbors before diving deeper. Uses a **Queue (FIFO)**. Guarantees the **shortest path in unweighted graphs**.
* **DFS (Depth-First)**: Explores **branch-by-branch**, diving as deep as possible down one path to the bottom before backtracking. Uses a **Stack or Recursion (LIFO)**.

**Real-Life Analogy**

* BFS = A ripple of water expanding outward in equal circles.
* DFS = Walking down one path in a dark maze with your hand on the right wall until you hit a dead end, then backing up.

**Easy Trick to Remember**

BFS explores wide; DFS explores deep.`
    },
    {
      id: 30,
      q: "How does an HTTP handshake transition securely into HTTPS using TLS encryption?",
      a: `**Simple Answer**

The browser and server perform an initial **TLS Handshake** over port 443 before sending any application HTTP traffic:

1. **Client Hello**: Browser sends supported TLS versions, cipher suites, and a random number.
2. **Server Hello & Certificate**: Server selects cipher suite, sends its random number, and provides its **SSL/TLS Certificate** containing its Public Key.
3. **Certificate Verification**: Browser validates the certificate against built-in trusted Certificate Authorities (CAs).
4. **Key Exchange**: Browser generates a random Pre-Master Secret, encrypts it with the server's **Public Key**, and sends it. Only the server can decrypt it using its private key!
5. **Session Key Creation**: Both sides independently compute the exact same **Symmetric Session Key**.
6. **Encrypted Tunnel**: From this point forward, all HTTP requests and responses are encrypted using that symmetric session key!

**Easy Trick to Remember**

Use asymmetric lockboxes to safely agree upon a shared secret password, then whisper secretly using that password.`
    }
  ]
};
