export const pythonData = {
  title: "Python Programming",
  description:
    "Master Python's memory model, reference counting, mutable defaults, generators, decorators, the GIL, multiprocessing, dunder methods, context managers, and asyncio.",
  icon: "filecode",
  questions: [
    {
      id: 1,
      q: "What does it mean that Python is a 'dynamically typed' and 'interpreted' language?",
      a: `**Simple Answer**

* **Dynamically Typed**: You do NOT need to declare variable types (like \`int x = 5\`). Python checks and determines types **automatically at runtime**. A variable can hold an integer on line 1 and a string on line 2.
* **Interpreted**: Python code is not directly compiled into native machine code ahead of time. Instead, the standard CPython interpreter translates your source code into intermediate **Bytecode (\`.pyc\`)**, which the Python Virtual Machine (PVM) executes line-by-line.

**Comparison**

| Feature | Python (Dynamic & Interpreted) | C++ / Java (Static & Compiled) |
|---|---|---|
| Type Checking | At runtime | At compile time |
| Speed | Slower execution | Blazingly fast native machine code |
| Development Speed | Extremely fast, readable, concise | Slower (more boilerplate code) |

**Easy Trick to Remember**

Statically typed = Stamped concrete (type can never change). Dynamically typed = Play-Doh (can reshape from ball to snake anytime).`
    },
    {
      id: 2,
      q: "Explain how Memory Management and Reference Counting operate in Python.",
      a: `**Simple Answer**

In Python, everything is an object living in private heap memory. Python manages memory primarily using **Reference Counting**: every object keeps an internal integer counter tracking **how many variables or containers currently point to it**.

**How Reference Counting Works**

* When you assign an object to a variable: \`ref_count += 1\`.
* When a variable goes out of scope, is reassigned, or deleted with \`del\`: \`ref_count -= 1\`.
* **The instant \`ref_count == 0\`**: Nobody in the entire program can ever reach that object again! Python frees its memory immediately on the spot!

\`\`\`python
import sys
a = []          # Reference count = 1
b = a           # Reference count = 2
del b           # Reference count drops to 1
del a           # Reference count hits 0 -> Memory freed immediately!
\`\`\`

**The Major Flaw of Reference Counting**

It cannot handle **Circular References** (Object A points to B, and B points to A). Both have a count of 1, but both are completely disconnected from the program!

**Easy Trick to Remember**

Reference counting = A hotel room key counter. When all guests return their keys (count = 0), the cleaning staff cleans the room.`
    },
    {
      id: 3,
      q: "How does Python's Garbage Collector catch Circular References?",
      a: `**Simple Answer**

To clean up objects with circular references that Reference Counting misses, Python includes a secondary background **Generational Garbage Collector (GC)** that tracks reference cycles.

**The 3 Generations (0, 1, 2)**

Python divides all tracked container objects (lists, dicts, custom classes) into 3 generations based on how long they have survived:
* **Generation 0**: Newly created objects. Scanned and collected very frequently.
* **Generation 1**: Objects that survived a Gen 0 collection. Scanned less often.
* **Generation 2**: Long-lived objects (survived multiple sweeps). Scanned rarely.

**Cycle Detection Algorithm**

The GC periodically builds a graph of pointers between container objects, temporarily subtracts internal references between them, and checks if an isolated island has zero external references from root variables. If isolated, the entire circular island is destroyed!

**Easy Trick to Remember**

Reference counting does 95% of daily cleanup instantly; the Generational GC is the weekend detective that tracks down circular loops.`
    },
    {
      id: 4,
      q: "What is the difference between Mutable and Immutable objects in Python?",
      a: `**Simple Answer**

* **Mutable**: Objects whose internal state/values **CAN be changed after creation** without changing their memory address (\`id()\`).
* **Immutable**: Objects whose values **CANNOT be changed once created**. Modifying them actually creates a brand-new object in a different memory location!

**The Classification**

* **Immutable**: \`int\`, \`float\`, \`str\`, \`tuple\`, \`bool\`, \`frozenset\`
* **Mutable**: \`list\`, \`dict\`, \`set\`, custom classes

**Example**

\`\`\`python
# Immutable (str):
s = "cat"
# s[0] = "b"  # ERROR! Cannot mutate string.
s = "b" + s[1:] # Creates a BRAND NEW string object in memory!

# Mutable (list):
lst = [1, 2, 3]
lst.append(4) # Mutates the EXACT SAME list in place!
\`\`\`

**Why it matters**

Only immutable types can be used as **Dictionary Keys** or **Set Elements** because their hash value never changes!

**Easy Trick to Remember**

Mutable = A whiteboard (erase and rewrite). Immutable = Carved in stone (want a new message? Carve a new stone).`
    },
    {
      id: 5,
      q: "Explain the common mistake of using mutable objects as default function arguments.",
      a: `**Simple Answer**

In Python, **default function arguments are evaluated ONCE at function definition time (when the script is parsed)**, NOT every time the function is called!

If you use a mutable object (like a list or dict) as a default argument, **that exact same list is shared across EVERY future call to that function**!

**The Bug**

\`\`\`python
def add_item(item, target_list=[]): # DANGEROUS!
    target_list.append(item)
    return target_list

print(add_item("Apple"))  # ['Apple']
print(add_item("Banana")) # ['Apple', 'Banana']  <-- OOPS! Reused the old list!
\`\`\`

**The Senior Python Fix: Use \`None\` as Default**

\`\`\`python
def add_item(item, target_list=None):
    if target_list is None:
        target_list = [] # Fresh new list created on every call!
    target_list.append(item)
    return target_list
\`\`\`

**Easy Trick to Remember**

Default arguments are born once when code is read. Never give a newborn baby a shared mutable list.`
    },
    {
      id: 6,
      q: "What is List Comprehension, and why is it preferred over standard loops?",
      a: `**Simple Answer**

List Comprehension is an elegant, compact syntax for creating a new list from an existing iterable in a **single, readable line**.

**Syntax Comparison**

\`\`\`python
# Old-fashioned loop (4 lines):
squares = []
for x in range(10):
    if x % 2 == 0:
        squares.append(x ** 2)

# List Comprehension (1 line):
squares = [x ** 2 for x in range(10) if x % 2 == 0]
\`\`\`

**Why is it preferred?**

1. **Readability & Pythonic**: Clear and expressive once you know the pattern \`[expression for item in iterable if condition]\`.
2. **Faster Execution**: Runs at **C-level bytecode speed** inside the CPython interpreter, avoiding expensive repeated Python-level \`.append()\` method lookups!

**Rule of Thumb**

If your comprehension exceeds 2 lines or has nested loops that confuse readers, revert to a normal \`for\` loop!

**Easy Trick to Remember**

List comprehension = Stating what you want in one breath instead of giving a 4-step recipe.`
    },
    {
      id: 7,
      q: "What is a Generator, and how does the `yield` keyword work?",
      a: `**Simple Answer**

A Generator is a special type of function that **produces a stream of values lazily on-demand**, using the **\`yield\`** keyword instead of \`return\`.

**How \`yield\` Works**

* When a generator hits \`yield value\`, it **pauses its execution, saves its entire local state and stack frame, and yields the value** to the caller.
* When the caller requests the next item (\`next(gen)\` or next iteration in a \`for\` loop), the function **wakes up and resumes right after the yield statement**!

**Example**

\`\`\`python
def count_up_to(max_val):
    count = 1
    while count <= max_val:
        yield count  # Pauses here, resumes on next request!
        count += 1

gen = count_up_to(3)
print(next(gen)) # 1
print(next(gen)) # 2
print(next(gen)) # 3
\`\`\`

**Massive Memory Advantage**

Generating 10,000,000 numbers with a list consumes **400 MB of RAM**. A generator consumes **128 bytes** because it only calculates one number at a time!

**Easy Trick to Remember**

\`return\` packs up and goes home forever; \`yield\` takes a nap and waits for you to knock again.`
    },
    {
      id: 8,
      q: "Compare List Comprehension vs. Generator Expressions from a memory perspective.",
      a: `**Simple Answer**

The only syntax difference is brackets \`[]\` vs parentheses \`()\`, but their memory footprint is worlds apart:

* **List Comprehension (\`[x for x in data]\`)**: **Eager Evaluation**. Computes and allocates ALL elements into memory immediately.
* **Generator Expression (\`(x for x in data)\`)**: **Lazy Evaluation**. Computes NOTHING upfront; yields items one-by-one as requested.

**The Memory Showdown**

\`\`\`python
import sys

# List: Computes 10 million integers in RAM immediately
my_list = [x for x in range(10_000_000)]
print(sys.getsizeof(my_list)) # ~85 Megabytes!

# Generator: Creates a tiny lazy generator object
my_gen = (x for x in range(10_000_000))
print(sys.getsizeof(my_gen))  # Only 104 Bytes!
\`\`\`

**When to use which?**

* Use **Generator**: Processing large files, database streams, or pipelines where you only loop through data once.
* Use **List**: When you need index access (\`data[5]\`), length (\`len(data)\`), or need to iterate through the data multiple times.

**Easy Trick to Remember**

List = Buying 100 gallons of water in jugs that fill your garage. Generator = Turning on the kitchen faucet when you're thirsty.`
    },
    {
      id: 9,
      q: "What is a Python Decorator, and how do you implement one?",
      a: `**Simple Answer**

A Decorator is a function that **takes another function as an argument, adds extra behavior to it without modifying its source code, and returns the enhanced function**. It uses the **\`@decorator_name\`** syntax.

**How to Implement One (The 3-Layer Wrapper Pattern)**

\`\`\`python
from functools import wraps
import time

def timer(func):
    @wraps(func) # Preserves original function name and docstring!
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs) # Executes original function
        print(f"{func.__name__} took {time.time() - start:.4f}s")
        return result
    return wrapper

@timer
def heavy_computation():
    sum(range(10_000_000))

heavy_computation() # Automatically timed!
\`\`\`

**Standard Real-World Uses**

Authentication checks (\`@login_required\`), logging, caching/memoization (\`@lru_cache\`), rate limiting.

**Easy Trick to Remember**

Decorator = Putting a phone inside a protective shockproof case. The phone stays identical inside, but now has drop protection.`
    },
    {
      id: 10,
      q: "What is the Global Interpreter Lock (GIL), and how does it impact multi-threading?",
      a: `**Simple Answer**

The GIL is a mutex lock used by the standard **CPython** interpreter that **allows only ONE native thread to execute Python bytecode at any given moment**, even on an 8-core or 64-core CPU!

**Why does the GIL exist?**

CPython's memory management relies on Reference Counting. Without the GIL, multiple threads modifying reference counters simultaneously would trigger catastrophic race conditions and memory leaks. The GIL was the simplest, fastest solution for single-threaded performance.

**Impact on Multi-Threading**

* **CPU-Bound Tasks (Math, Video encoding)**: Python threads **CANNOT run in parallel**. Running a CPU-heavy task across 4 threads is actually *slower* than 1 thread due to GIL lock-switching overhead!
* **I/O-Bound Tasks (Network requests, file reads)**: Python threads work **wonderfully**! When a thread waits for network or disk I/O, it releases the GIL, allowing other threads to run.

**Easy Trick to Remember**

GIL = A single microphone on stage. 10 singers (threads) can stand on stage, but only the person holding the microphone can sing at any second.`
    },
    {
      id: 11,
      q: "How do you achieve true parallel execution for CPU-heavy tasks in Python?",
      a: `**Simple Answer**

To bypass the GIL and achieve true multi-core parallel execution in Python, use the **\`multiprocessing\` module** (or \`concurrent.futures.ProcessPoolExecutor\`).

**How it works**

Instead of spawning threads inside one process, \`multiprocessing\` **spawns completely independent OS processes, each with its own private Python interpreter and its own private GIL**!
All processes execute simultaneously across multiple physical CPU cores.

\`\`\`python
from multiprocessing import Pool

def square(n):
    return n * n

if __name__ == '__main__':
    with Pool() as pool:
        results = pool.map(square, [1, 2, 3, 4, 5, 6, 7, 8])
        print(results)
\`\`\`

**Alternative Modern Solutions**

1. Offload heavy computation to C-extensions (like **NumPy** or **PyTorch**), which release the GIL during matrix math!
2. Python 3.13+ experimental free-threaded build (no-GIL Python).

**Easy Trick to Remember**

Threads share one kitchen with one knife (GIL); Multiprocessing buys 8 separate kitchens with 8 separate chefs.`
    },
    {
      id: 12,
      q: "What is the difference between `is` and `==` operators?",
      a: `**Simple Answer**

* **\`==\` (Equality)**: Compares **VALUE**. Checks if two objects contain the same data.
* **\`is\` (Identity)**: Compares **MEMORY ADDRESS**. Checks if two variables point to the **exact same physical object in memory (\`id(a) == id(b)\`)**.

**Comparison Example**

\`\`\`python
list1 = [1, 2, 3]
list2 = [1, 2, 3] # Identical values, but separate heap objects!

print(list1 == list2) # True  (Values are identical)
print(list1 is list2) # False (Different memory addresses!)

list3 = list1
print(list1 is list3) # True  (Both point to the same object)
\`\`\`

**The Golden Rule for \`None\`**

Always compare \`None\` using **\`is\`**, never \`==\`:
\`\`\`python
if user is None: # Correct and fast!
\`\`\`

**Easy Trick to Remember**

\`==\` asks: "Do our books have the same words?" \`is\` asks: "Are we holding the exact same physical copy of the book?"`
    },
    {
      id: 13,
      q: "Explain Python's Method Resolution Order (MRO) and the C3 Linearization algorithm.",
      a: `**Simple Answer**

Method Resolution Order (MRO) is the **exact order in which Python searches parent classes for a method or attribute** in multiple inheritance hierarchies.

**How to inspect it**

Call \`.mro()\` on any class:
\`\`\`python
class A: pass
class B(A): pass
class C(A): pass
class D(B, C): pass

print(D.mro())
# Output: [D, B, C, A, object]
\`\`\`

**The C3 Linearization Algorithm**

Python uses the C3 Linearization algorithm to calculate MRO, guaranteeing three critical properties:
1. Subclasses come before parents (\`D\` checked before \`B\`).
2. Preserves order of base classes listed in class definition (\`class D(B, C)\` checks \`B\` before \`C\`).
3. Monotonicity: A parent class is never checked twice before all its children have finished.

**Easy Trick to Remember**

MRO = The family chain of command. If kid D doesn't know the answer, they ask parent B, then parent C, then grandparent A.`
    },
    {
      id: 14,
      q: "What are `*args` and `**kwargs` inside function definitions?",
      a: `**Simple Answer**

They allow a function to accept an **arbitrary (variable) number of arguments**:

* **\`*args\`**: Captures extra **positional arguments as a TUPLE**.
* **\`**kwargs\`**: Captures extra **keyword/named arguments as a DICTIONARY**.

**Example**

\`\`\`python
def super_printer(*args, **kwargs):
    print("Positional args (tuple):", args)
    print("Keyword args (dict):", kwargs)

super_printer(1, 2, "hello", name="Alice", role="Admin")
# args   -> (1, 2, 'hello')
# kwargs -> {'name': 'Alice', 'role': 'Admin'}
\`\`\`

**Unpacking Syntax**

You can also use \`*\` and \`**\` in reverse to unpack collections into arguments:
\`\`\`python
params = [1, 2]
add(*params) # Equivalent to add(1, 2)
\`\`\`

**Easy Trick to Remember**

\`*args\` collects loose boxes into a row; \`**kwargs\` collects labeled packages into a cabinet.`
    },
    {
      id: 15,
      q: "What are Dunder (Double Underscore) methods, and what do `__init__` and `__str__` execute?",
      a: `**Simple Answer**

Dunder methods (Magic methods) are special methods with double underscores before and after their names that **allow your custom classes to integrate with Python's built-in syntax and operators** (like \`len()\`, \`print()\`, \`+\`, \`[]\`).

**The Top Dunder Methods**

* **\`__init__(self, ...)\`**: The **Constructor / Initializer**. Runs automatically when a new instance is created to set initial state.
* **\`__str__(self)\`**: The **Human-Readable String**. Runs when you call \`print(obj)\` or \`str(obj)\`.
* **\`__len__(self)\`**: Lets your object work with \`len(obj)\`.
* **\`__add__(self, other)\`**: Lets you use the \`+\` operator: \`obj1 + obj2\`.

**Code Example**

\`\`\`python
class Book:
    def __init__(self, title, pages):
        self.title = title
        self.pages = pages

    def __str__(self):
        return f"'{self.title}' ({self.pages} pages)"

    def __len__(self):
        return self.pages

book = Book("Python 101", 300)
print(book)      # Prints: 'Python 101' (300 pages)
print(len(book)) # Prints: 300
\`\`\`

**Easy Trick to Remember**

Dunder methods = The electrical sockets that let your custom class plug into Python's native power grid.`
    },
    {
      id: 16,
      q: "What is the purpose of the `__slots__` attribute in a class definition?",
      a: `**Simple Answer**

By default, Python stores an object's instance variables in a dynamic dictionary called \`__dict__\`. Defining **\`__slots__\` replaces \`__dict__\` with a small fixed-size array**, drastically reducing memory consumption and speeding up attribute access.

**The Memory Savings**

A standard Python object with \`__dict__\` takes ~150 bytes even with only 2 variables.
With \`__slots__\`, memory drops by **60% to 70%**!

\`\`\`python
class PointWithSlots:
    __slots__ = ('x', 'y') # Only these 2 attributes allowed!
    def __init__(self, x, y):
        self.x = x
        self.y = y

# If you instantiate 10,000,000 points, __slots__ saves gigabytes of RAM!
\`\`\`

**Trade-Off**

You cannot dynamically attach new arbitrary attributes to the instance at runtime (\`point.z = 10\` will throw an \`AttributeError\`).

**Easy Trick to Remember**

Normal class = A purse where you can toss random items anytime. \`__slots__\` = A molded plastic case with cutouts for only specific tools.`
    },
    {
      id: 17,
      q: "Explain Deep Copy vs. Shallow Copy mechanics using Python's `copy` module.",
      a: `**Simple Answer**

* **Shallow Copy (\`copy.copy(x)\`)**: Creates a new outer container, but **copies references to the nested objects inside**. Modifying a nested list affects BOTH copies!
* **Deep Copy (\`copy.deepcopy(x)\`)**: Recursively clones the outer container **AND duplicates all nested objects inside**. The new object is 100% independent.

**Code Demonstration**

\`\`\`python
import copy

original = [[1, 2, 3], [4, 5, 6]]

# Shallow Copy:
shallow = copy.copy(original)
shallow[0][0] = 999
print(original[0][0]) # 999! OOPS, original was corrupted!

# Deep Copy:
deep = copy.deepcopy(original)
deep[0][0] = 111
print(original[0][0]) # 999! Original is completely safe and isolated!
\`\`\`

**Easy Trick to Remember**

Shallow = Copying a folder containing bookmarks to shared files. Deep = Copying the folder and downloading separate copies of every file inside.`
    },
    {
      id: 18,
      q: "What is the purpose of Context Managers and the `with` statement?",
      a: `**Simple Answer**

Context Managers guarantee that **system resources (files, network sockets, database locks) are properly acquired and automatically cleaned up**, even if an unhandled exception or crash occurs!

**The Classic Example: File Handling**

\`\`\`python
# Without 'with' (Risky: if code crashes, file handle leaks open):
f = open('data.txt', 'r')
content = f.read()
f.close()

# With Context Manager (Safe: file closes automatically no matter what!):
with open('data.txt', 'r') as f:
    content = f.read()
# Closed automatically here!
\`\`\`

**How it works under the hood**

Any class implementing two dunder methods is a Context Manager:
1. **\`__enter__()\`**: Acquires the resource and returns it to \`as var\`.
2. **\`__exit__()\`**: Runs automatically when leaving the block, handling cleanup and suppressing exceptions if requested.

**Easy Trick to Remember**

\`with\` statement = A hotel key card that turns on the room lights when you enter and automatically turns them off when you leave.`
    },
    {
      id: 19,
      q: "What is the difference between a Function and a Method in Python?",
      a: `**Simple Answer**

* **Function**: A standalone block of code defined using \`def\` outside of any class. Called by name directly: \`calculate(5)\`.
* **Method**: A function defined **inside a class definition** that is bound to an object instance or class. Its first parameter is always **\`self\`** (or \`cls\`): \`user.calculate(5)\`.

**Comparison**

\`\`\`python
# Function:
def add(a, b):
    return a + b

# Method:
class Calculator:
    def add(self, a, b): # Method bound to an instance
        return a + b
\`\`\`

**Under the Hood**

When you call \`calc.add(1, 2)\`, Python automatically translates it into:
\`Calculator.add(calc, 1, 2)\`, passing the instance as the implicit first argument (\`self\`)!

**Easy Trick to Remember**

Function = An independent freelancer. Method = An employee on an object's payroll.`
    },
    {
      id: 20,
      q: "Explain `classmethod` vs. `staticmethod` decorators.",
      a: `**Simple Answer**

* **\`@classmethod\`**: Bound to the **CLASS itself**, not an instance. Receives the class (**\`cls\`**) as its first argument. Can access and modify class state.
* **\`@staticmethod\`**: Bound to **NEITHER class nor instance**. Receives no implicit first argument (no \`self\`, no \`cls\`). It is just a plain function namespaced inside a class for logical grouping.

**Comparison Code**

\`\`\`python
class User:
    species = "Human"

    @classmethod
    def from_string(cls, user_str): # Factory constructor pattern!
        name, age = user_str.split(",")
        return cls(name, int(age))

    @staticmethod
    def is_adult(age): # Pure utility helper function
        return age >= 18
\`\`\`

**Primary Use Case**

* Use **\`@classmethod\`**: Alternative constructors (factories like \`from_json\`, \`from_csv\`).
* Use **\`@staticmethod\`**: Utility helpers that don't need to read or touch any class or instance attributes.

**Easy Trick to Remember**

Classmethod knows its family (\`cls\`); Staticmethod is an outsider living in the guest room.`
    },
    {
      id: 21,
      q: "What is the difference between `append()` and `extend()` methods on a list?",
      a: `**Simple Answer**

* **\`append(x)\`**: Adds its argument as **ONE single element** to the end of the list (even if the argument is a list!).
* **\`extend(iterable)\`**: Iterates through the argument and appends **each individual item** to the end of the list.

**Visual Code Comparison**

\`\`\`python
# append adds the nested list as a single child:
a = [1, 2]
a.append([3, 4])
print(a) # [1, 2, [3, 4]] -> Length is 3!

# extend unpacks elements into the list:
b = [1, 2]
b.extend([3, 4])
print(b) # [1, 2, 3, 4] -> Length is 4!
\`\`\`

**Easy Trick to Remember**

\`append\` puts the whole box into your backpack; \`extend\` empties the contents of the box into your backpack.`
    },
    {
      id: 22,
      q: "How does the `lambda` operator work in Python?",
      a: `**Simple Answer**

A \`lambda\` function is a **small, anonymous, one-line inline function** that can take any number of arguments, but can only contain **ONE single expression** (whose result is automatically returned).

**Syntax**

\`\`\`python
# lambda arguments : expression
square = lambda x: x ** 2
print(square(5)) # 25
\`\`\`

**Primary Use Case: Inline Callbacks and Sorting Keys**

Sorting a list of dictionaries by a custom field:
\`\`\`python
users = [{'name': 'Bob', 'age': 30}, {'name': 'Alice', 'age': 25}]

# Sort users by age:
users.sort(key=lambda u: u['age'])
\`\`\`

**Pythonic Best Practice**

Never assign a lambda to a variable name (\`add = lambda x, y: x + y\` ✗); use standard \`def add(x, y): return x + y\` ✓. Only use lambdas as throwaway inline arguments!

**Easy Trick to Remember**

Lambda = A disposable paper cup for quick one-time use.`
    },
    {
      id: 23,
      q: "What is the difference between a `List`, a `Tuple`, and a `Set`?",
      a: `**Simple Answer**

These are Python's three primary built-in collection types:

* **List (\`[]\`)**: **Ordered, Mutable, Allows Duplicates**. Slower, consumes more memory.
* **Tuple (\`())\`**: **Ordered, IMMUTABLE, Allows Duplicates**. Fast, compact memory, can be used as dictionary keys.
* **Set (\`{}\`)**: **UNORDERED, Mutable, Unique Elements ONLY (No duplicates!)**. Uses hash tables for instant **O(1)** lookups.

**Comparison Table**

| Feature | List \`[1, 2]\` | Tuple \`(1, 2)\` | Set \`{1, 2}\` |
|---|:---:|:---:|:---:|
| Ordered? | ✓ Yes | ✓ Yes | ✗ No |
| Mutable? | ✓ Yes | ✗ No | ✓ Yes |
| Duplicates? | ✓ Yes | ✓ Yes | ✗ No |
| Lookup Speed | **O(n)** | **O(n)** | **O(1)** Instant |

**Easy Trick to Remember**

List = A shopping list (can edit). Tuple = A birth date record (cannot edit). Set = A VIP guest list (no duplicates allowed).`
    },
    {
      id: 24,
      q: "How does dictionary lookups achieve average O(1) time complexity?",
      a: `**Simple Answer**

Python dictionaries (\`dict\`) are implemented internally using a **compact Hash Table**. When you query \`d[key]\`, Python runs the key through an internal hash function (\`hash(key)\`), maps it to an array index, and jumps **directly to that memory address in O(1) constant time**!

**Why Dictionary Keys MUST be Hashable**

To look up an index instantly, the key's hash must never change.
* ✓ **Hashable & Allowed as Keys**: \`str\`, \`int\`, \`tuple\`, \`frozenset\` (all immutable).
* ✗ **Unhashable & Forbidden**: \`list\`, \`dict\`, \`set\` (mutable — throws \`TypeError: unhashable type\`).

**Python 3.7+ Insertion Ordering**

Since Python 3.7, dictionaries are officially guaranteed to **remember the insertion order of keys** with a memory-efficient split-table implementation!

**Easy Trick to Remember**

Dictionary = An indexed library catalog. The book code points you to the exact shelf number immediately.`
    },
    {
      id: 25,
      q: "What is the difference between `remove()`, `pop()`, and `clear()` on a list?",
      a: `**Simple Answer**

All three delete elements from a Python list, but in completely different ways:

* **\`list.remove(value)\`**: Searches for the **FIRST OCCURRENCE of a VALUE** and removes it. Returns \`None\`. Throws \`ValueError\` if not found.
* **\`list.pop(index)\`**: Removes the element at a specific **INDEX** and **RETURNS that deleted value**. Defaults to removing the last element (\`pop(-1)\`).
* **\`list.clear()\`**: Empties the **ENTIRE list** in place, resetting length to 0.

**Code Example**

\`\`\`python
lst = [10, 20, 30, 20]

lst.remove(20) # Removes first 20 -> [10, 30, 20]
val = lst.pop(1) # Removes index 1 (30) and returns 30! -> [10, 20]
lst.clear()     # Removes everything -> []
\`\`\`

**Easy Trick to Remember**

\`remove\` hunts by value. \`pop\` grabs by index position and hands it to you. \`clear\` nukes the whole list.`
    },
    {
      id: 26,
      q: "What is `asyncio`, and how does single-threaded concurrency operate?",
      a: `**Simple Answer**

\`asyncio\` is Python's built-in library for writing **concurrent, single-threaded programs using the \`async/await\` syntax and an Event Loop**.

**How Single-Threaded Concurrency Works**

In standard synchronous code, when a function makes an HTTP request, the entire Python thread is blocked frozen for 500ms waiting for the response.

With \`asyncio\`:
1. When a coroutine hits \`await fetch_data()\`, it **yields control back to the Event Loop**.
2. While waiting for the network bytes to arrive, the Event Loop runs other tasks that are ready to work.
3. Once data arrives, the Event Loop resumes the paused task right where it left off!

**Asyncio vs. Multithreading**

* **Multithreading**: Managed by the OS kernel (preemptive context switching, thread race conditions, heavy memory).
* **Asyncio**: Managed in Python user-space (**cooperative multitasking** — tasks voluntarily yield control at \`await\` points, 10x lighter memory!).

**Easy Trick to Remember**

Asyncio = A chef cooking 4 dishes at once by putting pasta in boiling water and chopping onions while the water boils, rather than staring at the pot.`
    },
    {
      id: 27,
      q: "What is the difference between `__repr__` and `__str__` methods?",
      a: `**Simple Answer**

Both dunder methods return string representations of an object, but they target completely different audiences:

* **\`__str__\`**: For the **END USER**. Focuses on being **clean, readable, and pretty**. Called by \`print(obj)\` and \`str(obj)\`.
* **\`__repr__\`**: For the **DEVELOPER**. Focuses on being **unambiguous, technical, and precise**. Ideally, it returns valid Python code that could recreate the object! Called by the interactive shell and \`repr(obj)\`.

**Code Example**

\`\`\`python
import datetime
today = datetime.date(2025, 1, 1)

print(str(today))  # '2025-01-01' (Readable for humans)
print(repr(today)) # 'datetime.date(2025, 1, 1)' (Exact code for developers)
\`\`\`

**Fallback Rule**

If \`__str__\` is not defined on a class, Python automatically falls back to \`__repr__\`. Always implement \`__repr__\` first!

**Easy Trick to Remember**

\`__str__\` is for the customer reading the receipt; \`__repr__\` is for the developer debugging the database entry.`
    },
    {
      id: 28,
      q: "Explain String Interning in Python.",
      a: `**Simple Answer**

String Interning is an optimization where Python **reuses one single immutable string object in memory for identical string literals**, rather than creating separate string copies.

**How it works**

Python automatically interns short strings that look like Python identifiers (alphanumeric and underscores):

\`\`\`python
a = "hello_world"
b = "hello_world"

print(a == b) # True
print(a is b) # True! Both point to the exact same memory address!
\`\`\`

**Why do we do it?**

1. **Massive Memory Savings**: Storing 1,000 instances of the column name \`"user_id"\` reuses 1 string in RAM.
2. **Lightning-Fast Comparison**: When comparing interned strings, Python checks **pointer addresses (\`is\`) in a single CPU cycle** instead of comparing character-by-character!

**Easy Trick to Remember**

String interning = Printing one poster and having 10 people look at it, rather than printing 10 identical posters.`
    },
    {
      id: 29,
      q: "What is the purpose of the `yield from` expression?",
      a: `**Simple Answer**

\`yield from <iterable>\` is syntactic sugar used inside a generator to **delegate value generation to a sub-generator or iterable**, transparently forwarding all values and handling two-way communication.

**Without \`yield from\` vs. With \`yield from\`**

\`\`\`python
# Clunky manual loop:
def generator_one():
    for item in [1, 2, 3]:
        yield item

# Elegant with yield from:
def generator_two():
    yield from [1, 2, 3] # One clean line!
\`\`\`

**Advanced Superpower: The Two-Way Tunnel**

Beyond saving a for loop, \`yield from\` opens a direct bidirectional communication channel, allowing \`.send()\` and exceptions thrown by the caller to pass straight through to the sub-generator (crucial for older asynchronous generator architectures!).

**Easy Trick to Remember**

\`yield from\` = Subcontracting a task. "Yield whatever that other team produces."`
    },
    {
      id: 30,
      q: "What does the `pass` statement execute?",
      a: `**Simple Answer**

The \`pass\` statement executes **absolutely nothing (a No-Op / No-Operation)**. It is a syntactic placeholder used when Python syntax requires a statement, but you have no code to execute.

**Why is it needed?**

Because Python uses indentation to define code blocks. An empty block is an immediate **\`IndentationError\`**!

\`\`\`python
# Syntax Error:
def calculate_tax():
    # Python expects an indented line here!

# Valid Placeholder:
def calculate_tax():
    pass # Tell Python: "I will implement this later!"

class CustomError(Exception):
    pass # Empty custom exception class!
\`\`\`

**pass vs. return**

* \`pass\`: Does nothing and continues executing subsequent lines in the function.
* \`return\`: Immediately terminates the function and returns a value.

**Easy Trick to Remember**

\`pass\` = An empty "Under Construction" sign keeping the road legally open while you build.`
    }
  ]
};
