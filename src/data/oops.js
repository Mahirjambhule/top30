export const oopsData = {
  title: "Object-Oriented Programming",
  description:
    "Master classes, objects, inheritance, polymorphism, encapsulation, abstraction, and the SOLID principles.",
  icon: "boxes",
  questions: [
    {
      id: 1,
      q: "What is Object-Oriented Programming (OOP), and how does it differ from Procedural Programming?",
      a: `**Simple Answer**

OOP is a programming style that organizes code around **real-world objects** containing both data (attributes) and actions (methods). Procedural programming organizes code as a sequence of step-by-step instructions (functions).

**Real-Life Analogy**

* **Procedural**: A cooking recipe. Step 1: chop onions, Step 2: heat oil, Step 3: stir. Functions operate on raw ingredients passed around.
* **OOP**: A smart kitchen with specialized appliances (Microwave, Blender, Fridge). Each appliance holds its own state and has buttons (methods) to perform actions.

**Comparison**

| Feature | Procedural (C, Pascal) | OOP (Java, C++, Python) |
|---|---|---|
| Focus | Step-by-step procedures | Objects & interactions |
| Data Security | Low (global data can be changed anywhere) | High (data hidden inside objects) |
| Code Reuse | Limited to function calls | High via Inheritance & Polymorphism |
| Scaling | Gets messy as code grows | Modular and easy to maintain |

**Key Points**

* OOP is built on 4 pillars: **Encapsulation, Abstraction, Inheritance, Polymorphism**
* Bundles data and behavior together
* Makes large codebases easier to maintain and test

**Interview Tip**

Highlight that OOP mirrors how humans perceive the real world, which makes designing complex systems much more intuitive.

**Easy Trick to Remember**

Procedural = verbs first (do this, then that). OOP = nouns first (who is doing it?).`
    },
    {
      id: 2,
      q: "What is the structural difference between a Class and an Object?",
      a: `**Simple Answer**

A **class** is a blueprint or template. An **object** is the real, physical instance created from that blueprint.

**Real-Life Analogy**

An architect's blueprint of a house is a **class**. The actual brick-and-mortar house you live in is an **object**. You can build 50 identical houses from one blueprint.

**Example**

\`\`\`java
class Car {
    String color;
    void drive() { System.out.println("Vroom!"); }
}

Car myCar = new Car(); // myCar is the Object, Car is the Class
\`\`\`

**Key Points**

* A class consumes **no memory** for data fields until an object is instantiated
* An object has its own copy of instance variables in heap memory
* One class can spawn thousands of independent objects

**Common Mistakes**

Calling instance methods directly on the class name instead of on an instance of the class (unless marked \`static\`).

**Easy Trick to Remember**

Class = Cookie cutter. Object = Cookie.`
    },
    {
      id: 3,
      q: "Explain Encapsulation and why it is critical for data security.",
      a: `**Simple Answer**

Encapsulation is **bundling data and the methods that operate on it into a single unit** while restricting direct access to the internal data from the outside world.

**Why do we need it?**

If anyone can directly modify your variables, they can put invalid or malicious values into your system (e.g., setting \`bankBalance = -99999\`). Encapsulation protects data integrity by forcing changes to go through validated methods (getters/setters).

**Real-Life Analogy**

A medical capsule (pill). The medicine inside is protected from moisture and dirt by the outer shell. You ingest the pill through the designated opening, not by ripping open the powder inside.

**Example**

\`\`\`java
public class BankAccount {
    private double balance; // hidden from direct access

    public void deposit(double amount) {
        if (amount > 0) balance += amount; // validation!
    }
    public double getBalance() { return balance; }
}
\`\`\`

**Key Points**

* Achieved using **private variables** + **public getters/setters**
* Prevents unauthorized modification and accidental corruption
* Allows you to change internal implementation without breaking client code

**Easy Trick to Remember**

Encapsulation = Put variables in a protective **capsule**.`
    },
    {
      id: 4,
      q: "What is Abstraction, and how does it differ from Encapsulation?",
      a: `**Simple Answer**

**Abstraction** means showing only the essential features of an object while hiding the complex background details. **Encapsulation** means hiding the data itself inside a container.

**Real-Life Analogy**

* **Abstraction**: Driving a car. You press the accelerator pedal to go faster. You don't need to know fuel injection timing or valve pressure to drive.
* **Encapsulation**: The internal engine components are sealed under the hood so you don't accidentally touch a spinning fan belt.

**Comparison**

| Feature | Abstraction | Encapsulation |
|---|---|---|
| Core Idea | **Hiding complexity** ("WHAT it does") | **Hiding data** ("HOW it is stored") |
| Implementation | Abstract classes & Interfaces | Access modifiers (\`private\`, \`protected\`) |
| Goal | Reduce cognitive load for the user | Protect data from external tampering |

**Key Points**

* Abstraction focuses on the interface (what you see and use)
* Encapsulation focuses on the implementation and boundary protection
* They work together: Encapsulation is often the mechanism that helps achieve Abstraction

**Interview Tip**

Sum it up in one sentence: "Abstraction hides complexity; Encapsulation hides data."`
    },
    {
      id: 5,
      q: "What is Inheritance, and what are its performance benefits and risks?",
      a: `**Simple Answer**

Inheritance is a mechanism where a new class (child/subclass) inherits properties and methods from an existing class (parent/superclass). It creates an **"IS-A"** relationship.

**Why do we need it?**

It eliminates duplicate code. If \`Dog\`, \`Cat\`, and \`Bird\` all have \`name\`, \`age\`, and \`eat()\`, you write those once in an \`Animal\` class and inherit them.

**Benefits & Risks**

* **Benefits**: Maximum code reuse, logical hierarchy, polymorphic handling.
* **Risks**: Tight coupling (changes in parent can break child classes), deep inheritance trees become impossible to debug ("fragile base class problem").

**Example**

\`\`\`java
class Animal {
    void eat() { System.out.println("Eating..."); }
}
class Dog extends Animal {
    void bark() { System.out.println("Woof!"); }
}
// Dog gets eat() for free!
\`\`\`

**Interview Tip**

Senior engineers prefer **Composition over Inheritance** ("HAS-A" over "IS-A") because inheritance creates brittle hierarchies that are hard to change later.

**Easy Trick to Remember**

Inheritance = Family genetics. You get your parents' traits for free.`
    },
    {
      id: 6,
      q: "Why does Java forbid Multiple Inheritance with classes, and how do Interfaces fix this?",
      a: `**Simple Answer**

Java forbids a class from extending more than one class to avoid the **Diamond Problem** (ambiguity when two parents have a method with the same name). Java fixes this by allowing classes to implement multiple **interfaces**.

**The Diamond Problem**

Imagine Class A has \`display()\`. Classes B and C both inherit from A and override \`display()\`. If Class D inherits from both B and C, which \`display()\` should D call? The compiler cannot decide.

\`\`\`text
     A (display)
    / \\
   B   C (both override display)
    \\ /
     D  <-- Which display() should D run?
\`\`\`

**How Interfaces Fix It**

An interface declares only method signatures (no state). If two interfaces define \`void run()\`, class D provides **one single implementation** that satisfies both. No conflict!

**Key Points**

* Java supports multiple inheritance of **type** (via interfaces), not **implementation** (classes)
* C++ allows multiple class inheritance using virtual base classes, but it adds complexity

**Easy Trick to Remember**

Diamond problem = two parents giving conflicting orders. Interfaces = one kid deciding how to do the job.`
    },
    {
      id: 7,
      q: "What is Polymorphism, and what are its two primary types?",
      a: `**Simple Answer**

Polymorphism means **"many forms"**. It allows a single interface or method call to behave differently depending on the object executing it.

**The Two Primary Types**

1. **Compile-Time Polymorphism (Static Binding)**:
   * Decided when code is compiled.
   * Example: **Method Overloading** (same method name, different parameter lists).
2. **Runtime Polymorphism (Dynamic Binding)**:
   * Decided while the program is running.
   * Example: **Method Overriding** (child class replaces parent's implementation).

**Real-Life Analogy**

The word "Speak". If you tell a human to speak, they say "Hello". If you tell a dog to speak, it barks "Woof". The command is the same, but the behavior depends on who is receiving it.

**Example**

\`\`\`java
Animal myPet = new Dog();
myPet.makeSound(); // Calls Dog's version at runtime -> "Woof!"
\`\`\`

**Interview Tip**

Interviewers love asking how runtime polymorphism works under the hood. Always mention **dynamic method dispatch** and the **vtable** (virtual method table).

**Easy Trick to Remember**

Poly = many, Morph = shapes. Same button, different reaction.`
    },
    {
      id: 8,
      q: "Break down Method Overloading vs. Method Overriding simply.",
      a: `**Simple Answer**

* **Overloading**: Same method name, different parameters, within the **same class**.
* **Overriding**: Same method name, exact same parameters, in a **child class** replacing the parent's logic.

**Comparison Table**

| Feature | Overloading | Overriding |
|---|---|---|
| Location | Same class | Parent & Child classes |
| Method Signature | Same name, **different** parameters | Same name, **identical** parameters |
| Return Type | Can be different | Must be same (or covariant) |
| Binding Time | Compile time (early binding) | Runtime (late binding) |
| Inheritance Needed? | No | Yes |

**Example**

\`\`\`java
// Overloading
int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }

// Overriding
class Parent { void greet() { System.out.println("Hi"); } }
class Child extends Parent { void greet() { System.out.println("Hello World"); } }
\`\`\`

**Easy Trick to Remember**

Over**load** = more cargo in the same truck (different arguments). Over**ride** = take the driver seat and steer your own way.`
    },
    {
      id: 9,
      q: "What is an Abstract Class, and when should you use it?",
      a: `**Simple Answer**

An abstract class is a **half-finished class** that cannot be instantiated directly. It serves as a base class containing common code plus empty method placeholders that subclasses *must* implement.

**Why do we need it?**

When multiple related classes share common attributes and code, but certain specific behaviors must be defined uniquely by each subclass.

**Real-Life Analogy**

Think of a government standard for a "Vehicle". It specifies that every vehicle must have a VIN number and an engine, and must have a way to \`steer()\`. But you can't buy a generic "Vehicle" at a dealership — you buy a \`Car\` or \`Motorcycle\` that implements \`steer()\`.

**Example**

\`\`\`java
abstract class Shape {
    String color;
    void showColor() { System.out.println(color); } // concrete method
    abstract double area(); // child must calculate its own area!
}
\`\`\`

**When to use it?**

* When classes share state (fields like \`color\`) and non-abstract methods
* When you want to provide a common base with default behavior

**Easy Trick to Remember**

Abstract class = A half-built house where kids must finish their own rooms.`
    },
    {
      id: 10,
      q: "What is an Interface, and how does it differ structurally from an Abstract Class?",
      a: `**Simple Answer**

An interface is a **pure contract** that lists what a class must do, without specifying how it does it. Any class that implements the interface promises to provide the code for those methods.

**Comparison Table**

| Feature | Interface | Abstract Class |
|---|---|---|
| Multiple Inheritance | A class can implement **multiple** interfaces | A class can extend only **one** class |
| State / Fields | Only \`public static final\` constants | Can have instance variables & mutable state |
| Methods | Abstract by default (can have default/static methods) | Can have full concrete methods and constructors |
| Relationship | "CAN-DO" behavior (e.g., \`Cloneable\`, \`Serializable\`) | "IS-A" hierarchy (e.g., \`Dog IS-A Animal\`) |
| Speed | Slightly slower method lookup | Faster direct method lookup |

**Rule of Thumb**

* Use **Interface** when unrelated classes need to share a common capability (e.g., both a \`User\` and a \`Document\` can be \`Printable\`).
* Use **Abstract Class** when related classes share code and internal state.

**Easy Trick to Remember**

Interface = Signed contract ("You promise to do this"). Abstract Class = Family blueprint with shared DNA.`
    },
    {
      id: 11,
      q: "Explain Compile-time Polymorphism (Static Binding) mechanics under the hood.",
      a: `**Simple Answer**

Compile-time polymorphism happens when the compiler determines **exactly which method to call before the program ever runs**, based on parameter types and counts.

**How does it work under the hood?**

The compiler uses a process called **Name Mangling** (or function signature decoration). It renames overloaded functions internally by appending their parameter types to the function name.

For example:
* \`add(int, int)\` becomes \`add_int_int\`
* \`add(double, double)\` becomes \`add_double_double\`

At runtime, the program jumps directly to that specific hardcoded memory address with zero overhead.

**Key Points**

* Fastest possible execution (zero runtime lookup cost)
* Includes **Method Overloading** and **Operator Overloading** (in C++)
* Errors (e.g., passing wrong types) are caught immediately at compile time

**Interview Tip**

Emphasize that static binding has **zero runtime performance penalty** because there is no pointer chasing or table lookup.

**Easy Trick to Remember**

Static Binding = The train track is already switched before the train leaves the station.`
    },
    {
      id: 12,
      q: "Explain Runtime Polymorphism (Dynamic Binding) using the Virtual Method Table (VMT).",
      a: `**Simple Answer**

Dynamic binding means the decision of which overridden method to run is postponed until the program is running, based on the actual object created in memory. It works using a hidden lookup table called the **Vtable (Virtual Table)**.

**How does it work step-by-step?**

1. Every class with virtual/overridden methods gets a hidden **Vtable** (an array of function pointers).
2. Every object of that class gets a hidden pointer (\`vptr\`) pointing to that Vtable.
3. When you write \`parentRef.speak()\`, the program follows \`vptr\` to the object's Vtable.
4. It reads the function address at index 0 and jumps to the child class's \`speak()\` function!

\`\`\`text
[Animal reference] ---> [Dog object in Heap]
                          └── vptr ───> [Dog Vtable]
                                          └── speak() -> Dog::speak() address
\`\`\`

**Key Points**

* Enables flexible code where new subclasses work automatically without changing caller code
* Small trade-off: one extra pointer dereference (tiny fraction of a nanosecond)
* In Java, all non-static, non-final methods are virtual by default

**Easy Trick to Remember**

Vtable = A phone directory. The program looks up the number at runtime before calling.`
    },
    {
      id: 13,
      q: "What is a Constructor, and what are the different variants?",
      a: `**Simple Answer**

A constructor is a special method automatically invoked when an object is created with \`new\`. Its job is to initialize the object's fields and set up its valid starting state.

**Variants**

1. **Default Constructor**: Takes no arguments. Provided automatically by the compiler if you don't write any constructor.
2. **Parameterized Constructor**: Takes arguments to initialize fields with custom values at creation time.
3. **Copy Constructor**: Initializes a new object by copying data from an existing object of the same class.

**Example**

\`\`\`java
class User {
    String name;
    // Parameterized Constructor
    User(String name) { this.name = name; }
    // Copy Constructor
    User(User other) { this.name = other.name; }
}
\`\`\`

**Key Rules**

* Same name as the class
* Has **no return type** (not even \`void\`)
* If you write any custom constructor, the compiler removes its free default constructor!

**Easy Trick to Remember**

Constructor = Birth certificate. Fills in your initial details the moment you are created.`
    },
    {
      id: 14,
      q: "What is a Destructor, and how does it compare to Garbage Collection?",
      a: `**Simple Answer**

A **destructor** is a method called automatically right before an object is destroyed to release external resources (files, sockets, memory). **Garbage Collection (GC)** is an automatic background process that scans heap memory and frees unreferenced objects.

**Comparison**

| Feature | Destructor (C++) | Garbage Collection (Java, C#, JS) |
|---|---|---|
| Timing | **Deterministic** (runs immediately when object goes out of scope) | **Non-deterministic** (runs whenever GC feels like running) |
| Manual effort | Written by programmer | Automatic by runtime engine |
| Resource safety | Guaranteed RAII cleanup for files and locks | Cleans memory only; files/sockets need \`try-with-resources\` |

**Why Java doesn't have destructors**

Java handles memory automatically via GC. However, non-memory resources (database connections, network sockets) must still be closed manually using \`AutoCloseable\` and \`try-with-resources\`.

**Easy Trick to Remember**

Destructor = Taking out the trash yourself immediately. GC = The city garbage truck coming whenever it wants.`
    },
    {
      id: 15,
      q: "Explain the difference between a Shallow Copy and a Deep Copy.",
      a: `**Simple Answer**

* **Shallow Copy**: Copies the top-level values. For reference fields, it only copies the memory addresses, meaning both copies point to the **exact same internal objects**.
* **Deep Copy**: Creates a 100% independent clone by duplicating both the top object and all nested objects referenced inside it.

**Real-Life Analogy**

* **Shallow Copy**: Sharing a Google Doc link. You both have a link, but if one edits the text, both see the change.
* **Deep Copy**: Downloading a Word doc file to your laptop. Editing your copy has zero effect on the original file.

**Code Visual**

\`\`\`java
// Shallow copy problem:
Person b = a.shallowCopy();
b.address.city = "Tokyo"; // Oops! a.address.city ALSO changes to "Tokyo"

// Deep copy:
Person c = a.deepCopy();
c.address.city = "London"; // Safe! a remains untouched.
\`\`\`

**Common Mistakes**

Assuming \`Object.clone()\` in Java does a deep copy. By default, it does a shallow copy!

**Easy Trick to Remember**

Shallow = shared pointers inside. Deep = totally separate islands.`
    },
    {
      id: 16,
      q: "What is the function of the `this` keyword inside a class method?",
      a: `**Simple Answer**

The \`this\` keyword is a reference variable that refers to the **current object** whose method or constructor is being executed.

**Primary Uses**

1. **Disambiguate shadowing**: Distinguish instance variables from method parameters with the same name (\`this.name = name\`).
2. **Constructor chaining**: Call another constructor of the same class (\`this("defaultName")\`).
3. **Passing the current object**: Pass itself as an argument to another method (\`eventHandler.register(this)\`).
4. **Method chaining**: Return \`this\` from setters to enable builder-style fluent APIs (\`user.setName("A").setAge(20)\`).

**Example**

\`\`\`java
class Student {
    String name;
    Student(String name) {
        this.name = name; // this.name is field, name is parameter
    }
}
\`\`\`

**Key Points**

* \`this\` cannot be used inside static methods because static methods belong to the class, not to any object
* In C++, \`this\` is a pointer (\`this->name\`), while in Java/C#, it is a reference

**Easy Trick to Remember**

\`this\` = "Me, right here, right now."`
    },
    {
      id: 17,
      q: "What is the purpose of the `super` keyword in inheritance hierarchies?",
      a: `**Simple Answer**

The \`super\` keyword is used in a subclass to access methods, fields, or constructors belonging to its **direct parent class**.

**Three Main Uses**

1. **Invoke parent constructor**: \`super(name, age);\` — must be the very first statement inside the child constructor.
2. **Call overridden parent method**: \`super.speak();\` — runs the parent's version before adding child-specific behavior.
3. **Access shadowed parent field**: \`super.taxRate;\` — gets parent's variable if the child declared a variable with the same name.

**Example**

\`\`\`java
class Employee {
    Employee(String id) { System.out.println("Base ID: " + id); }
}
class Manager extends Employee {
    Manager(String id) {
        super(id); // passes id to Employee constructor
    }
}
\`\`\`

**Common Mistakes**

Putting code before \`super()\` in a constructor. The compiler will reject it because the parent must be born before the child can initialize!

**Easy Trick to Remember**

\`super\` = "Call Mom and Dad for help."`
    },
    {
      id: 18,
      q: "What do the access modifiers private, protected, and public enforce?",
      a: `**Simple Answer**

Access modifiers set visibility boundaries on classes, variables, and methods to control who is allowed to read or modify them.

**Comparison Table**

| Modifier | Inside Same Class | Subclass (Inherited) | Same Package | Everywhere (World) |
|---|:---:|:---:|:---:|:---:|
| **private** | ✓ Yes | ✗ No | ✗ No | ✗ No |
| **default** (package-private) | ✓ Yes | ✗ No (if diff package) | ✓ Yes | ✗ No |
| **protected** | ✓ Yes | ✓ Yes (even diff package) | ✓ Yes | ✗ No |
| **public** | ✓ Yes | ✓ Yes | ✓ Yes | ✓ Yes |

**Principle of Least Privilege**

Always start with \`private\`. Only widen visibility to \`protected\` or \`public\` when there is an explicit architectural reason to do so.

**Easy Trick to Remember**

Private = My diary. Protected = Family heirloom. Public = Billboards on the highway.`
    },
    {
      id: 19,
      q: "What is the structural meaning of the `static` keyword on variables and methods?",
      a: `**Simple Answer**

The \`static\` keyword means that a member belongs to the **class itself**, rather than to any individual instance (object). All objects share one single copy.

**Key Characteristics**

* **Static Variable**: Allocated once in memory when the class is loaded. Ideal for constants (\`Math.PI\`) or shared counters (\`userCount\`).
* **Static Method**: Can be called without creating an object (\`Math.max(5, 10)\`).
* **Restriction**: Static methods **cannot** access non-static variables or call non-static methods directly, because they don't have a \`this\` pointer.

**Example**

\`\`\`java
class Counter {
    static int count = 0;
    Counter() { count++; } // every new object increments the SAME counter
}
\`\`\`

**Common Mistakes**

Trying to use \`this\` inside a static method or trying to override a static method (static methods are bound at compile-time and cannot be overridden dynamically).

**Easy Trick to Remember**

Static = One for the whole team. Non-static = One in every backpack.`
    },
    {
      id: 20,
      q: "What is the functional difference between an Association, an Aggregation, and a Composition?",
      a: `**Simple Answer**

These describe how two classes relate to each other:

* **Association**: General "uses-a" relationship (loose connection).
* **Aggregation**: "Has-a" relationship where the child can **exist independently** of the parent (weak ownership).
* **Composition**: "Part-of" relationship where the child **cannot exist** without the parent (strong ownership).

**Real-Life Analogy**

* **Association**: A Doctor and a Patient. They know about each other, but each has an independent life.
* **Aggregation**: A School and Students. If the school closes down, the students still exist.
* **Composition**: A Human and a Heart. If the human dies, the heart dies with them.

**Key Takeaway**

In code:
* If deleting the parent deletes the child too -> **Composition**
* If the child is passed in from outside and survives -> **Aggregation**

**Easy Trick to Remember**

Aggregation = Borrowed book (survives if you leave). Composition = Internal organ (dies with you).`
    },
    {
      id: 21,
      q: "Explain the Single Responsibility Principle (S in SOLID) simply.",
      a: `**Simple Answer**

A class should have **one, and only one, reason to change**. It should do one single job and do it well.

**Why do we need it?**

When a single class handles database queries, business logic, and UI rendering (a "God Object"), changing a database column can accidentally break your UI. Keeping responsibilities separate isolates bugs.

**Example**

\`\`\`java
// Bad: Does invoice calculation AND file saving AND email sending
class InvoiceManager { ... }

// Good: Split into three focused classes
class InvoiceCalculator { ... }
class InvoiceRepository { void saveToDb(Invoice i) { ... } }
class EmailService { void sendInvoice(Invoice i) { ... } }
\`\`\`

**Key Points**

* High cohesion and low coupling
* Classes become smaller, easier to read, test, and refactor
* Reduces merge conflicts in team environments

**Interview Tip**

If you describe a class using the word "AND" (e.g. "This class handles payments *and* formats receipt emails"), it violates SRP!

**Easy Trick to Remember**

SRP = One class, one job.`
    },
    {
      id: 22,
      q: "Explain the Open/Closed Principle (O in SOLID).",
      a: `**Simple Answer**

Software entities (classes, modules, functions) should be **Open for extension, but Closed for modification**.

**Why do we need it?**

You should be able to add new features or behaviors without touching and risking bugs in existing, battle-tested code.

**How to implement it?**

Use **interfaces** and **polymorphism** instead of giant \`if-else\` or \`switch\` statements.

**Example**

\`\`\`java
// Bad: Adding PayPal requires modifying this existing method!
if (type == CREDIT_CARD) payCard();
else if (type == PAYPAL) payPaypal();

// Good: Open for extension via interface
interface PaymentMethod { void pay(double amt); }
class CreditCardPayment implements PaymentMethod { ... }
class CryptoPayment implements PaymentMethod { ... } // added without editing old code!
\`\`\`

**Interview Tip**

Mention that whenever you see a huge \`switch(type)\` block that developers keep editing for every new requirement, OCP is being violated.

**Easy Trick to Remember**

Open the door for new visitors (extension), but don't knock down the walls (modification).`
    },
    {
      id: 23,
      q: "Explain the Liskov Substitution Principle (L in SOLID).",
      a: `**Simple Answer**

Subtypes must be **substitutable for their base types** without breaking the correctness of the program.

**The Classic Violation: Rectangle vs. Square**

In mathematics, a Square is a Rectangle. But in code:
* A Rectangle lets you set width and height independently: \`setW(5); setH(10);\` (Area = 50).
* If \`Square extends Rectangle\`, setting width forces height to change too!
* A function expecting a rectangle will get unexpected results with a square. This breaks LSP.

**Rule of Thumb**

If a child class throws \`UnsupportedOperationException\` for an inherited method or needs special \`if (obj instanceof Child)\` checks, it violates LSP.

**Key Points**

* Child classes should strengthen preconditions, not weaken postconditions
* Avoid inheriting just to reuse a single method if the conceptual relationship doesn't hold true

**Easy Trick to Remember**

LSP = If it looks like a duck and quacks like a duck, it shouldn't explode when you treat it like a duck.`
    },
    {
      id: 24,
      q: "Explain the Interface Segregation Principle (I in SOLID).",
      a: `**Simple Answer**

Clients should **never be forced to depend on methods they do not use**. It is better to have many small, specific interfaces than one fat, bloated interface.

**Real-Life Analogy**

A standard TV remote has buttons for volume and channels. If the remote also forced you to have buttons for microwave timer and car alarm, it would be confusing and cluttered.

**Example**

\`\`\`java
// Bad: Fat interface
interface Worker {
    void work();
    void eat(); // Robots can't eat!
}

// Good: Segregated interfaces
interface Workable { void work(); }
interface Feedable { void eat(); }

class Robot implements Workable {
    public void work() { System.out.println("Assembling..."); }
}
\`\`\`

**Key Points**

* Prevents empty "throw new UnsupportedException()" dummy method implementations
* Keeps interfaces lightweight and focused

**Easy Trick to Remember**

ISP = Don't force me to order a 10-course meal when I only asked for a coffee.`
    },
    {
      id: 25,
      q: "Explain the Dependency Inversion Principle (D in SOLID).",
      a: `**Simple Answer**

High-level modules should not depend on low-level modules; **both should depend on abstractions (interfaces)**. Also, abstractions should not depend on details; details should depend on abstractions.

**Real-Life Analogy**

Your laptop charger doesn't wire directly into the regional power plant's generator. It plugs into a **standard wall socket** (an abstraction). The power plant and your laptop both conform to the electrical socket specification.

**Example**

\`\`\`java
// Bad: High-level UserService directly depends on MySQLDatabase
class UserService {
    private MySQLDatabase db = new MySQLDatabase(); // hard-coupled!
}

// Good: Both depend on Database interface
interface Database { void save(User u); }
class UserService {
    private Database db;
    UserService(Database db) { this.db = db; } // injected!
}
\`\`\`

**Key Points**

* Enables **Dependency Injection (DI)**
* Makes unit testing effortless because you can swap a real database with a mock interface

**Easy Trick to Remember**

DIP = Plug into a socket, don't solder the wires directly to the generator.`
    },
    {
      id: 26,
      q: "What is an Abstract Method, and can you declare it inside a concrete class?",
      a: `**Simple Answer**

An abstract method is a method that has **a declaration (name, return type, parameters) but NO body (no implementation)**. And **NO**, you cannot declare an abstract method inside a concrete (normal) class; the class itself must be marked \`abstract\`.

**Why?**

If a concrete class were allowed to have an abstract method, someone could create an object of that class and call that empty method, causing the computer to crash because there is no executable code!

**Example**

\`\`\`java
abstract class Vehicle {
    abstract void startEngine(); // Valid: abstract method in abstract class
}

class Car extends Vehicle {
    void startEngine() { System.out.println("Turn key!"); } // MUST implement it!
}
\`\`\`

**Key Rules**

* Ends with a semicolon (\`;\`), no curly braces \`{}\`
* Cannot be \`private\` (subclasses wouldn't be able to see or implement it)
* Cannot be \`final\` or \`static\`

**Easy Trick to Remember**

Abstract method = An empty promise that children are legally required to fulfill.`
    },
    {
      id: 27,
      q: "What are the key benefits of using design patterns in object-oriented software development?",
      a: `**Simple Answer**

Design patterns are **battle-tested, reusable solutions to recurring software architecture problems**. They are not ready-made code libraries, but proven architectural blueprints.

**Key Benefits**

1. **Saves time**: You don't have to reinvent the wheel for common challenges like object creation or state change notifications.
2. **Common vocabulary**: Developers can instantly communicate complex ideas with a single term (e.g., "Let's use an Observer here").
3. **Ensures best practices**: Built-in adherence to SOLID principles, loose coupling, and high cohesion.
4. **Simplifies maintenance**: Code is structured in predictable patterns that any newcomer can understand.

**The Three Main Categories**

* **Creational**: Object creation mechanisms (Singleton, Factory, Builder)
* **Structural**: Assembling classes and objects into larger structures (Adapter, Decorator, Facade)
* **Behavioral**: Effective communication and responsibility distribution between objects (Observer, Strategy, Command)

**Easy Trick to Remember**

Design patterns = Architectural recipe books written by master chefs.`
    },
    {
      id: 28,
      q: "Explain the Singleton Design Pattern and its standard thread-safety challenges.",
      a: `**Simple Answer**

The Singleton pattern ensures that a class has **only one instance throughout the entire application lifecycle** and provides a global access point to it (e.g., Logger, Database Connection Pool).

**How it works**

1. Make the constructor **private** (so nobody can run \`new Singleton()\`).
2. Store the single instance in a **private static** variable.
3. Provide a **public static getInstance()** method.

**Thread-Safety Challenge**

In a multithreaded environment, two threads might call \`getInstance()\` simultaneously when the instance is null, resulting in two separate instances being created!

**The Solution: Double-Checked Locking**

\`\`\`java
class Singleton {
    private static volatile Singleton instance;
    private Singleton() {}

    public static Singleton getInstance() {
        if (instance == null) { // First check (no lock)
            synchronized (Singleton.class) {
                if (instance == null) { // Second check (with lock)
                    instance = new Singleton();
                }
            }
        }
        return instance;
    }
}
\`\`\`

**Easy Trick to Remember**

Singleton = The country's President. There can only be one at any given time.`
    },
    {
      id: 29,
      q: "What is the Factory Design Pattern, and what problem does it solve?",
      a: `**Simple Answer**

The Factory pattern creates objects **without exposing the exact instantiation logic to the client**. Instead of using \`new ConcreteClass()\`, the client asks a factory method to supply the required object based on input.

**Problem it solves**

Directly calling \`new\` couples your code to concrete classes. If you need to change constructor parameters or add new subclasses later, you have to find and modify every single \`new\` call throughout the entire app.

**Example**

\`\`\`java
class NotificationFactory {
    public static Notification createNotification(String channel) {
        if ("SMS".equalsIgnoreCase(channel)) return new SMSNotification();
        if ("EMAIL".equalsIgnoreCase(channel)) return new EmailNotification();
        throw new IllegalArgumentException("Unknown channel");
    }
}
\`\`\`

**Key Points**

* Promotes loose coupling and adheres to Open/Closed Principle
* Single location to update when new product types are introduced
* Client code only deals with the common interface (\`Notification\`)

**Easy Trick to Remember**

Factory pattern = Ordering food from a waiter. You order "Burger"; you don't enter the kitchen to assemble the meat and buns.`
    },
    {
      id: 30,
      q: "What is the Observer Design Pattern, and how does it implement event notification loops?",
      a: `**Simple Answer**

The Observer pattern defines a **one-to-many subscription model**. When one object (the Subject) changes its state, all its registered dependents (Observers) are notified and updated automatically.

**Real-Life Analogy**

Subscribing to a YouTube channel. When the creator uploads a new video (state change), YouTube automatically broadcasts a notification to all subscribed users. You don't have to refresh the creator's page every 5 minutes.

**How it works**

1. **Subject** maintains a list of observer interfaces: \`List<Observer> subscribers\`.
2. Has methods: \`subscribe(obs)\`, \`unsubscribe(obs)\`, and \`notifyAll()\`.
3. When an event occurs, \`notifyAll()\` loops through the list and calls \`obs.update()\` on each subscriber.

**Example**

\`\`\`java
interface Observer { void update(String news); }

class NewsChannel implements Observer {
    public void update(String news) { System.out.println("Breaking: " + news); }
}
\`\`\`

**Key Points**

* Core foundation of event-driven architectures, GUI event listeners, and Reactive programming (RxJava, Redux)
* Loose coupling: the Subject only knows that observers implement the \`Observer\` interface

**Easy Trick to Remember**

Observer = Pub/Sub newsletter subscription.`
    }
  ]
};
