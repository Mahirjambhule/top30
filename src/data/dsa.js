export const dsaData = {
  title: "Data Structures & Algorithms",
  description:
    "Master Big-O notation, arrays, linked lists, trees, graphs, sorting, searching, recursion, and dynamic programming.",
  icon: "binary",
  questions: [
    {
      id: 1,
      q: "What is the core difference between an Array and a Linked List in memory?",
      a: `**Simple Answer**

An **Array** stores elements in one single continuous block of memory right next to each other. A **Linked List** stores elements in scattered individual nodes across memory, with each node holding a pointer to the next one.

**Real-Life Analogy**

* **Array**: Seats in a movie theater with sequential numbers (1, 2, 3, 4). You can jump directly to seat #4 instantly.
* **Linked List**: A treasure hunt. Note #1 gives you a clue pointing to where Note #2 is hidden. You cannot jump to clue #4 without visiting clues 1, 2, and 3 first.

**Comparison Table**

| Feature | Array | Linked List |
|---|---|---|
| Access by Index | **O(1)** Instant | **O(n)** Must traverse sequentially |
| Insert/Delete at Start | **O(n)** Must shift elements | **O(1)** Just update head pointer |
| Insert/Delete at Middle | **O(n)** | **O(n)** to find + O(1) to splice |
| Memory Overhead | None (pure data) | Extra pointer per node |
| Cache Locality | Excellent (CPU loves contiguous memory) | Poor (scattered heap addresses) |

**Interview Tip**

Even though linked lists have O(1) insertion in theory, in practice arrays and dynamic arrays (\`vector\` / \`ArrayList\`) are almost always faster due to CPU cache caching continuous memory blocks.

**Easy Trick to Remember**

Array = Row of lockers (direct access). Linked List = Scavenger hunt (follow the clues).`
    },
    {
      id: 2,
      q: "Explain Big O Notation like I am five.",
      a: `**Simple Answer**

Big O Notation is a way to measure **how much slower an algorithm gets as the input size gets bigger and bigger**. It describes the worst-case growth rate, ignoring hardware speed.

**Real-Life Analogy**

Imagine you are looking for your lost shoe:
* **O(1) - Constant**: You put your shoe in the exact same closet every day. You grab it in 1 second, whether your house has 1 room or 100 rooms.
* **O(n) - Linear**: You search room by room. If the house doubles in rooms, your search time doubles.
* **O(n²) - Quadratic**: You compare every single shoe in your house with every other shoe. If you have 10 shoes, that's 100 checks. If 100 shoes, that's 10,000 checks!

**Common Big O Orders (Fastest to Slowest)**

1. **O(1)** — Instant (Hash table lookup, array index)
2. **O(log n)** — Extremely fast (Binary search)
3. **O(n)** — Proportional to size (Looping through array)
4. **O(n log n)** — Standard sorting (MergeSort, QuickSort)
5. **O(n²)** — Nested loops (Bubble sort)
6. **O(2ⁿ)** — Exponential (Brute-force subsets)

**Interview Tip**

Always drop constants and non-dominant terms: \`O(2n + 5)\` simplifies to just \`O(n)\`.

**Easy Trick to Remember**

Big O answers: "If my data gets 1,000,000 times bigger, will my computer freeze or handle it smoothly?"`
    },
    {
      id: 3,
      q: "How do Stack and Queue differ, and what are their real-world code uses?",
      a: `**Simple Answer**

* **Stack**: Operates on **LIFO** (Last In, First Out). The newest item added is the first one removed.
* **Queue**: Operates on **FIFO** (First In, First Out). The oldest item waiting in line is the first one served.

**Real-Life Analogy**

* **Stack**: A stack of clean plates at a buffet. You put clean plates on top, and you take plates from the top.
* **Queue**: A line at a coffee shop. The first customer who arrives gets their coffee first.

**Code Uses**

* **Stack Uses**:
  - Undo / Redo in text editors
  - Browser back-button navigation
  - Function call stack (recursion memory)
  - Parentheses matching \`({[]})\`
* **Queue Uses**:
  - Print spooler (first document sent prints first)
  - Breadth-First Search (BFS) graph traversal
  - Background task queues (e.g., BullMQ, RabbitMQ)

**Operations**

* Stack: \`push()\` and \`pop()\` — both O(1)
* Queue: \`enqueue()\` and \`dequeue()\` — both O(1)

**Easy Trick to Remember**

Stack = Pringles can (LIFO). Queue = Grocery store checkout line (FIFO).`
    },
    {
      id: 4,
      q: "What is a Hash Table, and how does it achieve O(1) lookups?",
      a: `**Simple Answer**

A Hash Table is a key-value data structure that uses a mathematical function (a **hash function**) to convert any key into an exact array index, enabling instant **O(1)** reads and writes.

**How it works step-by-step**

1. You supply a key: \`"username"\`.
2. The **hash function** converts \`"username"\` into a number, e.g., \`48291\`.
3. The table takes the modulo of that number with array size: \`48291 % 10 = 1\`.
4. The value is stored directly at \`array[1]\`.
5. When retrieving, the exact same calculation happens, pointing immediately to \`array[1]\`.

\`\`\`text
Key: "Alice" ---> [ Hash Function ] ---> Index: 3 ---> Storage: array[3] = "Alice's Data"
\`\`\`

**Key Points**

* Average time complexity: **O(1)** for insert, delete, and lookup
* Worst-case time complexity: **O(n)** if all keys collide into the exact same bucket
* Core structure behind Python \`dict\`, JavaScript \`Map\` / Object, Java \`HashMap\`, C++ \`unordered_map\`

**Easy Trick to Remember**

Hash table = An indexed library catalog. The book code tells you the exact shelf number instantly.`
    },
    {
      id: 5,
      q: "What is a Hash Collision, and how do databases resolve it?",
      a: `**Simple Answer**

A hash collision occurs when two **different keys** produce the **exact same index** after running through the hash function (e.g., both "John" and "Mary" hash to index 4).

**Why does it happen?**

Because possible keys are infinite (strings of any length), but the array size is finite (e.g., 1,000 buckets). By the Pigeonhole Principle, collisions are inevitable.

**Two Main Resolution Strategies**

1. **Chaining (Separate Chaining)**:
   * Each array slot contains a **linked list** (or a balanced BST) of entries.
   * If "John" and "Mary" both hash to index 4, index 4 simply holds a list with both \`[John, Mary]\`.
2. **Open Addressing (Linear Probing)**:
   * If slot 4 is already occupied, the algorithm looks at the next slot: 5, then 6, until it finds an empty spot.

**Interview Tip**

Mention that modern engines (like Java 8's \`HashMap\`) upgrade linked lists to Red-Black Trees once a single bucket exceeds 8 entries, preventing O(n) worst-case performance attacks.

**Easy Trick to Remember**

Collision = Two people showing up with tickets for seat #4. Chaining puts extra chairs at seat 4; Open Addressing tells the second person to sit in seat 5.`
    },
    {
      id: 6,
      q: "What is the difference between a Binary Tree and a Binary Search Tree (BST)?",
      a: `**Simple Answer**

* **Binary Tree**: Any tree where each node has **at most two children** (left and right), with no rules about order.
* **Binary Search Tree (BST)**: A binary tree with a strict rule: **all nodes in the left subtree are smaller** than the node, and **all nodes in the right subtree are larger**.

**Visual Example**

\`\`\`text
      Binary Tree                 Binary Search Tree (BST)
          (5)                                (5)
         /   \\                              /   \\
       (9)   (1)                          (3)   (8)
      (Random order!)                   /   \\     \\
                                      (1)   (4)   (9)
                                (Left < Root < Right)
\`\`\`

**Why the rule matters**

Because of the sorted rule, finding a number in a balanced BST takes **O(log n)** time! At each node, you compare your target and immediately throw away half the tree.

**Common Mistakes**

Assuming a BST is always O(log n). If you insert sorted elements \`[1, 2, 3, 4, 5]\`, a regular BST degenerates into a flat line (linked list) with **O(n)** lookup!

**Easy Trick to Remember**

BST rule: Left is Low, Right is Rich (higher).`
    },
    {
      id: 7,
      q: "How does a Binary Search Algorithm work, and what is its main prerequisite?",
      a: `**Simple Answer**

Binary search finds a target value inside a list by repeatedly dividing the search interval in half. Its absolute prerequisite is that the **array MUST be sorted**.

**How it works step-by-step**

1. Look at the middle element: \`mid = (low + high) / 2\`.
2. If \`target == arr[mid]\`, you found it!
3. If \`target < arr[mid]\`, target must be in the left half: set \`high = mid - 1\`.
4. If \`target > arr[mid]\`, target must be in the right half: set \`low = mid + 1\`.
5. Repeat until found, or \`low > high\` (not in array).

**Real-Life Analogy**

Opening a 1,000-page dictionary to find "Nightingale". You open the middle (letter M). Since N comes after M, you ignore the entire first 500 pages. You repeat this and find the word in about 10 flips.

**Example**

\`\`\`python
def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target: return mid
        elif arr[mid] < target: low = mid + 1
        else: high = mid - 1
    return -1
\`\`\`

**Complexity**

* Time: **O(log n)** — Can search 4 billion items in just 32 comparisons!
* Space: **O(1)** iterative.

**Easy Trick to Remember**

Guess the number: "Higher or lower?" Cut the suspect list in half every turn.`
    },
    {
      id: 8,
      q: "Explain the difference between Breadth-First Search (BFS) and Depth-First Search (DFS).",
      a: `**Simple Answer**

* **BFS (Breadth-First)** explores a tree or graph **level-by-level**, visiting all immediate neighbors before going deeper.
* **DFS (Depth-First)** explores **branch-by-branch**, diving as deep as possible down one path until it hits a dead end, then backtracks.

**Comparison Table**

| Feature | BFS | DFS |
|---|---|---|
| Traversal Order | Level by level | Deep down to leaves first |
| Underlying Data Structure | **Queue** (FIFO) | **Stack** or **Recursion** (LIFO) |
| Shortest Path? | Guarantees shortest path in unweighted graphs | Does not guarantee shortest path |
| Memory Usage | High (stores entire level of width) | Lower (stores depth of current path) |

**When to use which?**

* Use **BFS**: Finding shortest path (e.g., shortest route on GPS, fewest friendship degrees on LinkedIn).
* Use **DFS**: Maze solving, cycle detection, topological sorting, puzzle solutions.

**Easy Trick to Remember**

BFS = A ripple of water spreading outward evenly. DFS = A drill digging straight down to the center of the earth.`
    },
    {
      id: 9,
      q: "What is a Recursion, and what causes a Stack Overflow error?",
      a: `**Simple Answer**

Recursion is when a function **calls itself** to solve a smaller subproblem of the original problem. A **Stack Overflow** happens when recursion continues endlessly without stopping, completely filling the call stack memory.

**The Two Non-Negotiable Parts of Recursion**

1. **Base Case**: The stopping condition that returns a value without making another call.
2. **Recursive Step**: The call to itself with smaller/simpler input heading toward the base case.

**Example**

\`\`\`python
def factorial(n):
    if n <= 1: return 1         # Base Case
    return n * factorial(n - 1) # Recursive Step
\`\`\`

**Why Stack Overflow happens**

Every function call creates a "stack frame" in memory saving local variables and return addresses. If you forget the base case, thousands of frames pile up until the operating system runs out of allocated stack space and terminates your program.

**Easy Trick to Remember**

Recursion without a base case is like standing between two parallel mirrors: infinite reflections until the system crashes.`
    },
    {
      id: 10,
      q: "What is the difference between Bubble Sort and Merge Sort?",
      a: `**Simple Answer**

* **Bubble Sort** is an elementary sorting algorithm that repeatedly swaps adjacent elements if they are out of order. It is very slow (**O(n²)**).
* **Merge Sort** is an efficient divide-and-conquer algorithm that recursively splits the array in halves, sorts each half, and merges them back together (**O(n log n)**).

**Comparison**

| Metric | Bubble Sort | Merge Sort |
|---|---|---|
| Time Complexity (Avg/Worst) | **O(n²)** | **O(n log n)** |
| Space Complexity | **O(1)** (In-place) | **O(n)** (Requires temporary arrays) |
| Strategy | Brute-force pairwise swap | Divide and Conquer |
| Stability | Stable | Stable |
| Real-World Use | Teaching beginner concepts | Standard library sorting when stability matters |

**Interview Tip**

Merge sort is consistent: its best, average, and worst case are all **O(n log n)**. Its only downside is the extra O(n) memory required for merging.

**Easy Trick to Remember**

Bubble Sort = Bubbles floating slowly to the surface. Merge Sort = Divide a pile of papers in two, sort each pile, then zip them together.`
    },
    {
      id: 11,
      q: "How does Quick Sort work, and what is its worst-case scenario?",
      a: `**Simple Answer**

Quick Sort chooses a **pivot element**, partitions the array so all elements smaller than the pivot go to the left and larger go to the right, then recursively sorts both sides.

**Performance**

* **Average Case**: **O(n log n)** — extremely fast in practice with low constant factors.
* **Worst Case**: **O(n²)** — occurs when the pivot chosen is consistently the smallest or largest element (like choosing the first element on an already sorted array).

**How to avoid the worst case?**

1. Choose a **random pivot** rather than the first or last element.
2. Use **Median-of-Three** (take median of first, middle, and last elements).
3. Modern runtimes use **Introsort** (starts with QuickSort, switches to HeapSort if recursion goes too deep).

**Key Points**

* In-place sorting algorithm (Space complexity is **O(log n)** call stack)
* Cache-friendly because it works with contiguous memory

**Easy Trick to Remember**

Pick a leader (pivot), put shorter people on the left, taller on the right, repeat.`
    },
    {
      id: 12,
      q: "What is a Graph, and what is the difference between Directed and Undirected Graphs?",
      a: `**Simple Answer**

A Graph is a non-linear data structure consisting of **Vertices (nodes/points)** connected by **Edges (lines/connections)**.

**Difference**

* **Directed Graph (Digraph)**: Edges have an arrow showing a one-way direction from Node A to Node B.
* **Undirected Graph**: Edges are two-way bidirectional highways connecting Node A and Node B.

**Real-Life Analogy**

* **Undirected Graph**: Facebook friends. If Alice is friends with Bob, Bob is automatically friends with Alice.
* **Directed Graph**: Twitter / Instagram followers or Web URLs. You can follow Elon Musk without him following you back.

**Other Common Graph Variants**

* **Weighted Graph**: Edges have a cost/distance (e.g., Google Maps flight distance between cities).
* **Cyclic Graph**: A graph containing a path that loops back to the starting vertex.

**Easy Trick to Remember**

Undirected = Two-way handshake. Directed = One-way arrow.`
    },
    {
      id: 13,
      q: "Explain the Two-Pointer Technique with a classic scenario.",
      a: `**Simple Answer**

The Two-Pointer technique uses **two index pointers that move through an array (usually sorted) simultaneously**, often moving toward each other or in the same direction, reducing an O(n²) brute-force problem down to **O(n)**.

**Classic Scenario: Two Sum in a Sorted Array**

Find two numbers in \`[1, 2, 4, 6, 8, 11]\` that add up to \`10\`:
1. Pointer \`L\` starts at index 0 (1); pointer \`R\` starts at last index (11).
2. Sum = \`1 + 11 = 12\`. Too big! Move \`R\` left: \`R--\`.
3. Now sum = \`1 + 8 = 9\`. Too small! Move \`L\` right: \`L++\`.
4. Now sum = \`2 + 8 = 10\`. Target found in 3 steps!

\`\`\`python
def two_sum_sorted(arr, target):
    L, R = 0, len(arr) - 1
    while L < R:
        s = arr[L] + arr[R]
        if s == target: return [L, R]
        elif s < target: L += 1
        else: R -= 1
\`\`\`

**Key Points**

* Replaces nested loops with a single linear pass
* Common applications: reversing an array, palindrome checking, trapped rainwater

**Easy Trick to Remember**

Two pointers = Two hands closing in from opposite ends of a ruler.`
    },
    {
      id: 14,
      q: "What is the Sliding Window technique, and when should you use it?",
      a: `**Simple Answer**

The Sliding Window technique solves problems on **contiguous subarrays or substrings** by maintaining a window defined by two pointers (\`start\` and \`end\`) that expands and shrinks as it slides across the data.

**When to use it?**

Whenever a problem asks for:
* "Longest substring without repeating characters"
* "Maximum sum subarray of size K"
* "Smallest subarray with sum greater than X"

**Why is it better than brute force?**

Instead of recalculating the entire window from scratch every step (**O(n × k)**), you just **add the new element entering the right side** and **subtract the old element leaving the left side** (**O(n)**).

\`\`\`text
Window size 3:
[ 2,  1,  5 ], 1,  3,  2   ---> Sum = 8
  2, [ 1,  5,  1 ], 3,  2   ---> Sum = 8 - 2 + 1 = 7 (Calculated in O(1)!)
\`\`\`

**Key Points**

* Can be **Fixed size** (size k) or **Dynamic size** (expands until condition met, then shrinks)
* Eliminates repetitive calculations

**Easy Trick to Remember**

Sliding window = A magnifying glass sliding across a tape measure.`
    },
    {
      id: 15,
      q: "What is a Matrix, and how do you navigate it in code?",
      a: `**Simple Answer**

A Matrix is a **2D grid of numbers or characters**, arranged in **Rows** and **Columns** (an array of arrays).

**How to navigate in code**

You access any cell using two coordinates: \`grid[row][col]\`. To move to neighboring cells, you use direction arrays:

\`\`\`python
# 4 directional moves: Up, Down, Left, Right
dr = [-1, 1, 0, 0]
dc = [0, 0, -1, 1]

for i in range(4):
    new_r = r + dr[i]
    new_c = c + dc[i]
    # Always check boundaries!
    if 0 <= new_r < rows and 0 <= new_c < cols:
        visit(new_r, new_c)
\`\`\`

**Common Matrix Interview Problems**

* Number of Islands (BFS/DFS on grid)
* Word Search
* Rotate Image by 90 degrees
* Spiral Matrix Traversal

**Common Mistakes**

Mixing up rows and columns (\`grid[col][row]\`) or forgetting boundary check \`0 <= r < R\` before accessing the array.

**Easy Trick to Remember**

Matrix access: **Row first (y-axis / vertical), Column second (x-axis / horizontal)**.`
    },
    {
      id: 16,
      q: "What is the core difference between a Tree and a Graph?",
      a: `**Simple Answer**

A **Tree is simply a restricted type of Graph**. Specifically, a tree is an undirected graph that is **connected** and has **no cycles** (no loops).

**Key Differences**

| Feature | Tree | Graph |
|---|---|---|
| Root Node | Exactly one designated root | No designated root concept |
| Cycles | **Forbidden** (0 cycles allowed) | Permitted (can have loops) |
| Edges vs Vertices | If N vertices, exactly **N - 1 edges** | Any number of edges |
| Paths | Exactly one unique path between any two nodes | Can have multiple paths between two nodes |

**Real-Life Analogy**

* **Tree**: An organizational hierarchy chart. CEO at top, managers below, workers below them. Nobody can be their own boss's boss.
* **Graph**: A road network connecting cities. You can take alternate routes, go in circles, or take detours.

**Interview Tip**

Every Tree is a Graph, but not every Graph is a Tree.

**Easy Trick to Remember**

Tree = A graph with zero loops and one boss at the top.`
    },
    {
      id: 17,
      q: "What is an Adjacency Matrix vs. an Adjacency List for graphs?",
      a: `**Simple Answer**

They are the two primary ways to represent a graph in computer memory:
* **Adjacency Matrix**: A 2D grid of size \`V × V\` where cell \`[u][v] = 1\` if an edge exists.
* **Adjacency List**: An array or map where each vertex points to a list of its direct neighbors.

**Comparison Table**

| Feature | Adjacency Matrix | Adjacency List |
|---|---|---|
| Space Complexity | **O(V²)** (wastes memory if few edges) | **O(V + E)** (compact & efficient) |
| Check if edge (u, v) exists | **O(1)** Instant | **O(degree)** Must scan list |
| Find all neighbors of node | **O(V)** Must check whole row | **O(degree)** Direct access |
| Best for | Dense graphs (lots of edges) | Sparse graphs (few edges, standard) |

**Code Example (Adjacency List in JS)**

\`\`\`javascript
const graph = {
  "A": ["B", "C"],
  "B": ["A", "D"],
  "C": ["A"],
  "D": ["B"]
};
\`\`\`

**Interview Tip**

In 95% of interview questions, graphs are sparse. Always default to an **Adjacency List**.

**Easy Trick to Remember**

Matrix = Huge square table with many empty checkboxes. List = Personal address book for each person.`
    },
    {
      id: 18,
      q: "How does a Priority Queue work, and how does it differ from a standard Queue?",
      a: `**Simple Answer**

A standard queue pops elements strictly based on arrival time (**First-In, First-Out**). A **Priority Queue** pops the element with the **highest priority (or lowest value)**, regardless of when it arrived.

**Real-Life Analogy**

* **Standard Queue**: Movie theater ticket line. Whoever stands in line first gets served first.
* **Priority Queue**: Hospital Emergency Room. A patient with a heart attack is treated immediately ahead of someone with a minor finger scrape who arrived earlier.

**Under the Hood**

Priority Queues are almost always implemented using a **Binary Heap**:
* Insert element: **O(log n)**
* Pop highest priority (peek/extract-min): **O(log n)**
* Inspect top element: **O(1)**

**Common Applications**

* Dijkstra's Shortest Path Algorithm
* Huffman Coding (data compression)
* Finding Top K Frequent Elements

**Easy Trick to Remember**

Priority Queue = VIP line at an airport.`
    },
    {
      id: 19,
      q: "What is a Min-Heap and a Max-Heap?",
      a: `**Simple Answer**

A Heap is a complete binary tree that satisfies the **Heap Property**:
* **Min-Heap**: The parent node is always **smaller than or equal to** its children. The smallest element is always sitting right at the root!
* **Max-Heap**: The parent node is always **larger than or equal to** its children. The largest element is always sitting at the root!

**Visual Representation**

\`\`\`text
       Min-Heap                    Max-Heap
         [ 2 ]                       [ 90 ]
        /     \\                     /      \\
     [ 5 ]   [ 8 ]               [ 50 ]   [ 70 ]
    /    \\                      /     \\
  [12]  [10]                  [ 20 ]  [ 35 ]
  (Root is smallest)           (Root is largest)
\`\`\`

**Array Storage Magic**

Heaps don't use pointers! Because they are complete trees, they are stored in a regular 1D array:
* Left child of index \`i\` = \`2*i + 1\`
* Right child of index \`i\` = \`2*i + 2\`
* Parent of index \`i\` = \`(i - 1) // 2\`

**Key Points**

* Peek minimum/maximum: **O(1)**
* Insert / Delete: **O(log n)** via \`bubbleUp\` and \`bubbleDown\` (heapify)

**Easy Trick to Remember**

Min-Heap = Smallest climbs to top. Max-Heap = King of the hill at top.`
    },
    {
      id: 20,
      q: "Explain the difference between Greedy Algorithms and Dynamic Programming.",
      a: `**Simple Answer**

* **Greedy**: Makes the **locally optimal choice at each step**, hoping it leads to the global best solution. It never reconsiders or looks back.
* **Dynamic Programming (DP)**: Solves problems by breaking them into overlapping subproblems, **evaluates all choices**, and remembers previous answers to find the true global optimum.

**Real-Life Analogy**

You are hiking to the highest peak in dense fog:
* **Greedy**: At every step, you take whatever step goes uphill fastest. Problem: you might get stuck on a tiny hill (local maximum) and miss Mount Everest!
* **DP**: You map out paths, remember where paths lead, and calculate the true highest mountain route.

**Comparison Table**

| Feature | Greedy | Dynamic Programming |
|---|---|---|
| Speed | Usually faster (**O(n)** or **O(n log n)**) | Slower (**O(n²)**, **O(n×W)**) |
| Guarantees Optimum? | Only if problem exhibits greedy-choice property | **Always** guarantees true optimal answer |
| Backtracking | Never re-evaluates decisions | Explores and saves all relevant subproblems |

**Classic Examples**

* Greedy: Dijkstra's, Kruskal's, Huffman coding, Coin change (standard denominations).
* DP: 0/1 Knapsack, Longest Common Subsequence, Edit Distance.

**Easy Trick to Remember**

Greedy = Takes the sweetest piece of candy in front of them right now. DP = Plans the full meal to maximize satisfaction.`
    },
    {
      id: 21,
      q: "What is Memoization in Dynamic Programming?",
      a: `**Simple Answer**

Memoization is a **top-down** DP technique where you solve problems using recursion, but **cache (remember) the result of each subproblem** in a hash map or array so you never have to calculate the same thing twice.

**The Problem: Calculating Fibonacci(5)**

Without memoization, \`fib(5)\` computes \`fib(3)\` multiple times, resulting in terrible **O(2ⁿ)** exponential time:

\`\`\`text
            fib(5)
           /      \\
       fib(4)     fib(3)  <-- fib(3) computed here!
       /    \\
    fib(3)  fib(2)        <-- fib(3) re-computed again here!
\`\`\`

**The Solution: Top-Down Memoization**

\`\`\`python
memo = {}
def fib(n):
    if n <= 1: return n
    if n not in memo:
        memo[n] = fib(n - 1) + fib(n - 2) # Cache it!
    return memo[n]
\`\`\`

**Impact**

Reduces time complexity from **O(2ⁿ)** down to **O(n)**!

**Interview Tip**

Always identify overlapping subproblems first. If the same function inputs repeat, slap a cache on it.

**Easy Trick to Remember**

Memoization = Writing down answers in a notepad so you don't have to recalculate your homework.`
    },
    {
      id: 22,
      q: "What is Tabulation in Dynamic Programming?",
      a: `**Simple Answer**

Tabulation is a **bottom-up** DP technique where you solve the smallest subproblems first and store their results in a **table (array)**, iteratively building up to the final answer without using recursion.

**Memoization vs. Tabulation**

* **Memoization (Top-Down)**: Starts at the big problem (\`fib(n)\`), dives down via recursion, and caches answers on the way up.
* **Tabulation (Bottom-Up)**: Starts at the base cases (\`dp[0] = 0, dp[1] = 1\`), loops forward through an array, and finishes at \`dp[n]\`.

**Example**

\`\`\`python
def fib(n):
    if n <= 1: return n
    dp = [0] * (n + 1)
    dp[0], dp[1] = 0, 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]
\`\`\`

**Why prefer Tabulation?**

* Avoids recursion stack overflow limits
* Often allows space optimization (e.g., keeping only the last 2 variables instead of an entire array, saving O(1) space)

**Easy Trick to Remember**

Tabulation = Laying bricks from the ground up, one layer at a time.`
    },
    {
      id: 23,
      q: "How does Dijkstra's Algorithm work intuitively?",
      a: `**Simple Answer**

Dijkstra's algorithm finds the **shortest path from a single starting node to all other nodes** in a weighted graph with non-negative edge weights.

**Real-Life Analogy**

Dropping a drop of ink into water. The ink spreads outward at an equal pace in all directions, naturally touching the closest points first before reaching farther distances.

**Step-by-Step Mechanics**

1. Set distance to starting node = \`0\`, and all other nodes = \`Infinity\`.
2. Push \`(distance: 0, node: start)\` into a **Min-Heap (Priority Queue)**.
3. Pop the unvisited node with the smallest distance.
4. For all its neighbors, calculate: \`new_dist = current_dist + edge_weight\`.
5. If \`new_dist < known_dist\`, update known distance and push to heap (**Edge Relaxation**).
6. Repeat until all reachable nodes are visited.

**Complexity**

* Time: **O((V + E) log V)** using a binary min-heap
* Limitation: Does NOT work with negative edge weights (use Bellman-Ford for negative weights).

**Easy Trick to Remember**

Dijkstra = Always step onto the closest available stepping stone next.`
    },
    {
      id: 24,
      q: "What is a Trie data structure, and what is its primary use case?",
      a: `**Simple Answer**

A Trie (pronounced "try" or "tree") is a specialized **tree-like data structure used to store strings**, where each node represents a single character and shared prefixes share the same path.

**Primary Use Case**

* **Autocomplete and Search suggestions** (e.g., typing "app" suggests "apple", "application")
* Spell checkers
* IP routing tables (longest prefix match)

**Visual Example**

Storing "CAT", "CAP", "BAT":

\`\`\`text
         (Root)
        /      \\
      'C'      'B'
       |        |
      'A'      'A'
     /   \\      |
   'T'*  'P'*  'T'*   (* = marks valid word end)
\`\`\`

**Why use a Trie instead of a Hash Table?**

* Lookup time is **O(L)** where \`L\` is word length, independent of how many millions of words are stored!
* Instant prefix searches: finding all words starting with "pre" is fast and natural.

**Easy Trick to Remember**

Trie = Re**trie**val tree. Follow the letters like spelling out a word on a keyboard.`
    },
    {
      id: 25,
      q: "What is the difference between an Adjacency List and an Adjacency Matrix in terms of Space Complexity?",
      a: `**Simple Answer**

* **Adjacency Matrix**: Always takes **O(V²)** space, regardless of how few edges exist.
* **Adjacency List**: Takes **O(V + E)** space, storing only the edges that actually exist.

**Why this difference matters**

Imagine a social network with **1,000,000 users** where each user has an average of **100 friends**:
* **Matrix**: Needs a \`1,000,000 × 1,000,000\` grid = 1,000,000,000,000 cells (1 Terabyte of RAM!). 99.99% of cells will be 0!
* **List**: Needs 1,000,000 user entries + 100,000,000 friend pointers (~800 Megabytes of RAM). Fits comfortably on any phone!

**Summary Rule**

* Use **Matrix** only when graph is very dense (edges ≈ V²) or when V is very small (< 1,000).
* Use **List** for virtually all real-world software graphs.

**Easy Trick to Remember**

Matrix buys a mansion for everyone even if they live alone; List only buys chairs for people who actually show up.`
    },
    {
      id: 26,
      q: "What is a Disjoint Set (Union-Find) data structure?",
      a: `**Simple Answer**

A Disjoint Set (Union-Find) is a data structure that tracks elements partitioned into **non-overlapping (disjoint) groups**. It answers two questions blazingly fast:
1. **Find**: Which group does element X belong to?
2. **Union**: Merge group X and group Y into one single group.

**Primary Applications**

* Kruskal's Minimum Spanning Tree algorithm (checks if adding an edge creates a cycle)
* Detecting cycles in an undirected graph
* Finding connected components in networks

**The Two Secret Optimizations**

1. **Path Compression**: During \`find()\`, make every visited node point directly to the group leader (flattens the tree).
2. **Union by Rank**: Always attach the shorter tree under the taller tree.

**Performance**

With both optimizations, operations take **nearly O(1)** time — strictly \`O(α(n))\` (Inverse Ackermann function, which is less than 5 for all atoms in the universe!).

**Easy Trick to Remember**

Union-Find = Merger between companies. "Find" tells you who the CEO is; "Union" merges two teams under one CEO.`
    },
    {
      id: 27,
      q: "Explain the concept of Amortized Time Complexity.",
      a: `**Simple Answer**

Amortized time is the **average time per operation over a long sequence of operations**, where an occasional expensive operation is paid for by many cheap ones.

**Classic Example: Dynamic Array (ArrayList / vector / Python list)**

* Appending an item is usually **O(1)** (just write into the next slot).
* When the array becomes 100% full, it must allocate a double-sized array and copy all elements over (**O(n)** operation!).
* But this costly doubling happens very rarely (after 1, 2, 4, 8, 16... elements).
* If you distribute that copy cost evenly over all the appends, the **amortized cost per append is O(1)**!

**Real-Life Analogy**

Paying $1,200 for annual car insurance in January. That one day feels very expensive ($1,200), but your amortized cost is a manageable $100 per month across the full year.

**Interview Tip**

When asked for the time complexity of \`push_back\` on a vector, say: "It is **O(1) amortized**, although an individual resize operation takes O(n)."

**Easy Trick to Remember**

Amortized = Averaging out the rare heavy bills over lots of quiet days.`
    },
    {
      id: 28,
      q: "What is a Balanced Tree (like an AVL or Red-Black Tree), and why do we need them?",
      a: `**Simple Answer**

A Balanced Tree is a Binary Search Tree that **automatically rearranges itself (rotates) during insertions and deletions** to keep its height proportional to **O(log n)**, preventing the tree from degenerating into a flat linked list.

**Why do we need them?**

If you insert sorted data \`[1, 2, 3, 4, 5]\` into a naive BST, it becomes a single line:

\`\`\`text
   (1)
     \\
     (2)
       \\
       (3)  <-- Degenerates into a Linked List! Lookup takes O(n) time!
\`\`\`

A self-balancing tree performs **tree rotations** to rebalance itself into:

\`\`\`text
       (2)
      /   \\
    (1)   (4)  <-- Balanced! Lookup remains O(log n)!
         /   \\
       (3)   (5)
\`\`\`

**Standard Examples**

* **AVL Tree**: Stricter balance factor (difference in heights ≤ 1). Faster lookups.
* **Red-Black Tree**: Uses color rules. Slightly looser balance, but faster inserts/deletes. Powers C++ \`std::map\` and Java \`TreeMap\`.

**Easy Trick to Remember**

Balanced Tree = A gymnast shifting weight to stay steady and never fall over.`
    },
    {
      id: 29,
      q: "What is the difference between a Stable and an Unstable Sorting Algorithm?",
      a: `**Simple Answer**

A sorting algorithm is **Stable** if elements with identical keys maintain their **original relative order** after sorting. It is **Unstable** if their relative order might get scrambled.

**Visual Example**

Suppose you sort employees by age. You have two 25-year-olds:
Input: \`[Alice (25), Bob (25)]\` (Alice came first).

* **Stable Sort Result**: \`[Alice (25), Bob (25)]\` — Alice stays before Bob!
* **Unstable Sort Result**: \`[Bob (25), Alice (25)]\` — Bob jumped ahead of Alice!

**Which Algorithms are which?**

* **Stable**: Merge Sort, Insertion Sort, Bubble Sort.
* **Unstable**: Quick Sort, Heap Sort, Selection Sort.

**Why does stability matter?**

When sorting by multiple columns (e.g., sorting an Excel sheet first by First Name, and then by Last Name), an unstable sort would scramble your first sort!

**Easy Trick to Remember**

Stable = Preserves seniority when two people have a tie.`
    },
    {
      id: 30,
      q: "What is the Bit Manipulation technique, and why is it used?",
      a: `**Simple Answer**

Bit manipulation is the practice of **performing operations directly on the binary 0s and 1s of integers** using bitwise operators (\`AND\`, \`OR\`, \`XOR\`, \`NOT\`, \`<<\`, \`>>\`).

**Why is it used?**

1. **Blazing Speed**: Direct CPU register operations execute in a single machine cycle.
2. **Tiny Memory Footprint**: You can store 32 or 64 boolean flags inside one single integer (Bitmask).

**The Magic of XOR (\`^\`)**

* \`x ^ x = 0\` (any number XORed with itself is zero)
* \`x ^ 0 = x\`
* **Classic Interview Question**: "Find the single element in an array where every other element appears twice."
* Solution: XOR all numbers together! All pairs cancel out to 0, leaving only the unique number in **O(n)** time and **O(1)** space!

**Common Bit Tricks**

* Check if number is even/odd: \`(n & 1) == 0\`
* Check if power of two: \`(n & (n - 1)) == 0\`
* Multiply by 2: \`n << 1\`
* Divide by 2: \`n >> 1\`

**Easy Trick to Remember**

Bit manipulation = Operating directly on the hardware's native light switches.`
    }
  ]
};
