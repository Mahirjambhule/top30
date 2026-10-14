export const dbmsData = {
  title: "Database Management Systems",
  description:
    "Master ACID transactions, indexing, B+ Trees, normalization, locking, isolation levels, joins, replication, and the CAP theorem.",
  icon: "database",
  questions: [
    {
      id: 1,
      q: "What is the core difference between a DBMS and a Relational DBMS (RDBMS)?",
      a: `**Simple Answer**

A **DBMS** is any software that stores and manages data (can be files, XML, key-value). An **RDBMS** is a specialized DBMS that stores data in **structured tables with rows and columns** and enforces relationships between those tables.

**Comparison**

| Feature | DBMS (File system, XML) | RDBMS (PostgreSQL, MySQL, Oracle) |
|---|---|---|
| Data Structure | Files, trees, key-value | Tables (Relations) with Rows and Columns |
| Relationships | Not enforced | Enforced via Keys (Primary & Foreign Keys) |
| ACID Support | Often limited or missing | Strictly supported |
| Normalization | Not supported | Fully supported to prevent redundancy |
| Integrity Constraints | Managed by programmer | Automatically enforced by database engine |

**Real-Life Analogy**

* **DBMS**: A filing cabinet full of manila folders. You can dump documents anywhere, but nobody checks if a folder references a missing document.
* **RDBMS**: An interconnected spreadsheet system with strict dropdown validation. You cannot write a customer order without selecting a valid, existing Customer ID.

**Easy Trick to Remember**

DBMS = General data warehouse. RDBMS = Structured tables linked with relationships.`
    },
    {
      id: 2,
      q: "Explain ACID properties in deep detail with a production scenario.",
      a: `**Simple Answer**

ACID is a set of four guarantees that ensure database transactions are processed reliably, even during system crashes, power cuts, or network failures.

**Production Scenario: Transferring $100 from Alice to Bob**

* **A - Atomicity ("All or Nothing")**: Either both steps happen (Alice loses $100 AND Bob gains $100), or neither happens. If the server crashes halfway, the entire transaction rolls back.
* **C - Consistency ("Follow the Rules")**: Total money before the transfer must equal total money after. Account balance cannot drop below zero if there's a constraint.
* **I - Isolation ("No Peeking Halfway")**: If Charlie queries the balances while the transfer is running, he will either see the before state or the after state, never a half-finished state where money vanished.
* **D - Durability ("Saved Forever")**: Once the transfer returns "SUCCESS", the changes are written to disk (WAL log). Even if lightning strikes the data center 1 millisecond later, the $100 stays transferred.

**Key Points**

* A transaction is a unit of work that must succeed or fail as a single whole
* Governed by \`BEGIN TRANSACTION\`, \`COMMIT\`, and \`ROLLBACK\`

**Easy Trick to Remember**

ACID = All-or-nothing, Consistent rules, Isolated in private, Durable on disk.`
    },
    {
      id: 3,
      q: "What is the structural and behavioral difference between a Primary Key and a Unique Key?",
      a: `**Simple Answer**

Both ensure that all values in a column are distinct, but a table can have **only ONE Primary Key**, and it **can NEVER contain NULL**. A table can have **MULTIPLE Unique Keys**, and they **CAN accept NULL** values.

**Comparison Table**

| Feature | Primary Key | Unique Key |
|---|---|---|
| Max Count | Exactly **1** per table | **Multiple** allowed per table |
| NULL Values | **Never allowed** (\`NOT NULL\` enforced) | Allowed (one or more depending on engine) |
| Default Index | Creates a **Clustered Index** | Creates a **Non-Clustered Index** |
| Purpose | Primary identifier of a row (e.g., \`user_id\`) | Secondary unique fields (e.g., \`email\`, \`phone\`) |

**Real-Life Analogy**

* **Primary Key**: Your Social Security Number (or National ID). Every citizen must have one, no two are identical, and you cannot have a "blank" ID.
* **Unique Key**: Your email address or passport number. You might not have a passport (NULL), but if you do, it must be unique.

**Easy Trick to Remember**

Primary = The captain (only 1, never missing). Unique = Distinct badges (many allowed, optional).`
    },
    {
      id: 4,
      q: "What is a Foreign Key, and how does it enforce Referential Integrity?",
      a: `**Simple Answer**

A Foreign Key is a column in one table that links to the **Primary Key of another table**. It enforces **Referential Integrity** by preventing "orphan records" (e.g., an order placed by a customer that doesn't exist).

**How it protects data**

1. **Insert protection**: You cannot insert an \`Order\` with \`customer_id = 999\` if customer 999 does not exist in the \`Users\` table.
2. **Delete protection**: You cannot delete a customer if they still have active orders, unless explicitly configured with cascade rules.

**Cascading Actions**

* \`ON DELETE CASCADE\`: Deleting a user automatically deletes all their orders.
* \`ON DELETE SET NULL\`: Deleting a user sets the order's \`customer_id\` to NULL.
* \`ON DELETE RESTRICT\`: Blocks the deletion if any child records exist (safest default).

**Example**

\`\`\`sql
CREATE TABLE Orders (
    order_id INT PRIMARY KEY,
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE RESTRICT
);
\`\`\`

**Easy Trick to Remember**

Foreign Key = A guest badge. You cannot enter the building unless a real employee sponsors you.`
    },
    {
      id: 5,
      q: "How does Database Indexing work under the hood using B+ Trees?",
      a: `**Simple Answer**

A database index works like the **index at the back of a textbook**. Instead of scanning all 10,000,000 rows one-by-one (**Full Table Scan**), the database navigates a balanced **B+ Tree** to find the exact row in 3 or 4 disk jumps (**O(log n)**).

**How a B+ Tree Works**

* **Internal Nodes**: Hold search keys and child pointers to guide the search (like road signs).
* **Leaf Nodes**: Hold all the actual data records (or row pointers) in sorted order.
* **Linked Leaves**: All leaf nodes are linked together like a doubly-linked list, making range queries (\`WHERE age BETWEEN 20 AND 30\`) lightning fast!

\`\`\`text
                 [  50  ]                 <-- Root Node
               /          \\
         [ 20 ]            [ 75 ]         <-- Internal Nodes
        /      \\          /      \\
     [5,10]->[20,30]->[50,60]->[75,90]   <-- Leaf Nodes (linked horizontally!)
\`\`\`

**Why B+ Tree over Binary Tree?**

B+ Trees have high "fan-out" (each node can hold hundreds of keys). A tree of depth 3 can hold millions of records, minimizing expensive mechanical disk I/O reads.

**Easy Trick to Remember**

B+ Tree = Road signs on top, actual houses connected by a sidewalk on the bottom.`
    },
    {
      id: 6,
      q: "Why don't we just place an index on every single column in our database tables?",
      a: `**Simple Answer**

Because **indexes speed up READS, but slow down WRITES and consume heavy disk space**. Every time you \`INSERT\`, \`UPDATE\`, or \`DELETE\`, every index on that table must be rewritten and rebalanced.

**The Trade-Offs**

1. **Slow Writes**: An insert into a table with 10 indexes triggers 1 table insert + 10 B+ Tree updates and rebalances.
2. **Storage Bloat**: Index structures often end up taking more storage space than the actual table data!
3. **Memory Waste**: Indexes must be cached in RAM (buffer pool). Too many indexes push hot table data out of cache.

**Rule of Thumb for Indexing**

* ✓ Index columns frequently used in \`WHERE\`, \`JOIN\`, and \`ORDER BY\` clauses.
* ✗ Don't index low-cardinality columns (e.g., boolean \`is_active\` or \`gender\` with only 2 values — full scan is faster).
* ✗ Don't index tables with heavy write volume and few reads.

**Easy Trick to Remember**

Every index is a secretary who has to rewrite a notebook every time you make a change.`
    },
    {
      id: 7,
      q: "What is Database Normalization, and what specific problems does it solve?",
      a: `**Simple Answer**

Normalization is the process of organizing database tables to **eliminate data redundancy** and prevent **update/delete anomalies**. It splits large, messy tables into smaller, clean tables linked by relationships.

**The Three Disasters it Solves**

1. **Insertion Anomaly**: You cannot add a new course because no student has enrolled in it yet.
2. **Update Anomaly**: If a customer's address appears in 50 order rows, changing their address requires updating all 50 rows. Forget one, and data becomes inconsistent.
3. **Deletion Anomaly**: Deleting the last order of a customer accidentally deletes the customer's account info from existence.

**Real-Life Analogy**

Writing a customer's full home address on every single receipt vs. writing just their \`CustomerID\` and keeping their address in a separate Customer table.

**Easy Trick to Remember**

Normalization = Store every piece of information in exactly one place.`
    },
    {
      id: 8,
      q: "Break down 1NF, 2NF, and 3NF paradigms with clear architectural rules.",
      a: `**Simple Answer**

* **1NF (First Normal Form)**: Each cell must have **atomic (single) values**, and rows must be unique. No comma-separated lists!
* **2NF (Second Normal Form)**: Must be in 1NF + **No partial dependencies** (every non-key column must depend on the *whole* primary key, not just part of a composite key).
* **3NF (Third Normal Form)**: Must be in 2NF + **No transitive dependencies** (non-key columns must not depend on other non-key columns).

**The Famous Memory Rhyme**

> "Every non-key attribute must depend on **the key**, **the whole key**, and **nothing but the key**, so help me Codd."

**Example Transformations**

* **Violates 1NF**: \`Skills = "Java, SQL, Docker"\` -> Split into separate rows or a join table.
* **Violates 2NF**: In table \`(StudentID, CourseID, CourseFee)\`, \`CourseFee\` depends only on \`CourseID\`, not on \`StudentID\` -> Move \`CourseFee\` to a separate \`Courses\` table.
* **Violates 3NF**: In table \`(StudentID, ZipCode, City)\`, \`City\` depends on \`ZipCode\` (not directly on StudentID) -> Move ZipCode-City mapping to its own table.

**Easy Trick to Remember**

1NF: Atomic cells. 2NF: Whole key. 3NF: No middleman dependencies.`
    },
    {
      id: 9,
      q: "What is Denormalization, and what are the exact performance trade-offs in modern production scale?",
      a: `**Simple Answer**

Denormalization is the intentional process of **adding redundant data back into a database to avoid expensive table JOINs** and speed up read queries in high-scale systems.

**Why do we do it?**

Joining 6 large tables on every homepage load crushes database CPU. By duplicating the author's name directly inside the \`Posts\` table, you fetch everything in one simple, fast lookup.

**Trade-Offs**

| Advantage | Disadvantage |
|---|---|
| Blazing fast read queries | Slower write operations |
| Fewer JOINs needed | Extra storage consumption |
| Simpler analytics queries | Risk of data inconsistency if updates fail to sync |

**Modern Production Best Practice**

* Normalize OLTP (transactional) databases where write integrity is critical.
* Denormalize OLAP (data warehouses, read replicas, search caches) for high-speed reporting and analytics.

**Easy Trick to Remember**

Normalize for clean writing; Denormalize for blazing reading.`
    },
    {
      id: 10,
      q: "What is the structural and storage difference between a Clustered and a Non-Clustered Index?",
      a: `**Simple Answer**

* **Clustered Index**: Determines the **physical order of the actual table data on disk**. The leaf nodes ARE the table rows. You can have only **ONE** per table.
* **Non-Clustered Index**: A separate helper structure that holds a sorted copy of specific columns along with a **pointer to the actual row**. You can have **MANY** per table.

**Real-Life Analogy**

* **Clustered Index**: A dictionary. The words are physically printed in alphabetical order. The book itself IS the index.
* **Non-Clustered Index**: The index at the back of a history textbook. It lists topics with page numbers pointing to where the content actually lives.

**Comparison Table**

| Feature | Clustered Index | Non-Clustered Index |
|---|---|---|
| Count per table | Exactly **1** | Many (up to hundreds) |
| Physical sorting | Physically arranges data rows on disk | Separate B+ tree referencing row addresses |
| Speed | Fastest possible retrieval | Slower (requires an extra pointer lookup) |
| Default | Created automatically on \`PRIMARY KEY\` | Created on \`UNIQUE\` constraints or manually |

**Easy Trick to Remember**

Clustered = The book itself is sorted. Non-Clustered = An index list with page numbers pointing inside.`
    },
    {
      id: 11,
      q: "Explain Inner Join vs. Left Join vs. Right Join vs. Full Outer Join using set evaluation mechanics.",
      a: `**Simple Answer**

JOINs combine rows from two tables based on a related column:

* **INNER JOIN**: Returns only rows that have a **match in BOTH tables**.
* **LEFT JOIN**: Returns **ALL rows from the left table**, plus matched data from the right table (unmatched right columns show \`NULL\`).
* **RIGHT JOIN**: Returns **ALL rows from the right table**, plus matched data from the left table.
* **FULL OUTER JOIN**: Returns **ALL rows from both tables**, filling \`NULL\` wherever there's no match.

**Visual Guide**

\`\`\`text
   Table A        Table B
   [ 1, 2 ]       [ 2, 3 ]

INNER JOIN:      [ 2 ]                 (Only the intersection)
LEFT JOIN:       [ 1 (NULL), 2 (match)] (All of A, right fills NULL)
RIGHT JOIN:      [ 2 (match), 3 (NULL)] (All of B, left fills NULL)
FULL OUTER JOIN: [ 1, 2, 3 ]           (Everything from both sides)
\`\`\`

**Interview Tip**

Over 90% of production queries use **INNER JOIN** or **LEFT JOIN**. RIGHT JOIN is rarely used because developers simply flip the table order to use LEFT JOIN.

**Easy Trick to Remember**

Inner = VIP club (both must agree). Left = Loyal to Left table no matter what.`
    },
    {
      id: 12,
      q: "What is a Cross Join (Cartesian Product) and its performance risk?",
      a: `**Simple Answer**

A CROSS JOIN produces the **Cartesian Product** of two tables: every single row from Table A is combined with every single row from Table B.

**Performance Risk**

If Table A has **10,000 rows** and Table B has **10,000 rows**, a CROSS JOIN produces:
\`10,000 × 10,000 = 100,000,000 rows!\`
This can instantly exhaust database memory, crash the connection, and lock the table.

**When is it actually useful?**

Generating all possible combinations:
* Sizes \`[S, M, L]\` × Colors \`[Red, Blue, Green]\` = All product variants
* Generating a calendar grid of dates × store locations for sales reporting

**Accidental Cross Joins**

Happens when developers forget the \`ON\` condition in an old-style SQL query:
\`\`\`sql
-- DANGEROUS! Missing WHERE clause creates Cartesian Product!
SELECT * FROM Customers, Orders;
\`\`\`

**Easy Trick to Remember**

Cross Join = Multiply rows. 100 × 100 = 10,000 rows.`
    },
    {
      id: 13,
      q: "What is a Self Join, and what is its standard real-world engineering use case?",
      a: `**Simple Answer**

A Self Join is a regular join where a **table is joined with itself**. You treat the same table as two separate virtual copies using table aliases (\`e\` and \`m\`).

**Standard Real-World Use Case: Employee-Manager Hierarchy**

In an \`Employees\` table, every employee has an \`employee_id\` and a \`manager_id\`. But the manager is ALSO an employee in the exact same table!

\`\`\`sql
SELECT 
    e.name AS Employee, 
    m.name AS Manager
FROM Employees e
LEFT JOIN Employees m ON e.manager_id = m.employee_id;
\`\`\`

**Other Use Cases**

* Finding duplicate records in a table
* Comparing rows with consecutive dates
* Category & Subcategory parent-child trees

**Easy Trick to Remember**

Self Join = Looking in a mirror to compare yourself with other family members in the same house.`
    },
    {
      id: 14,
      q: "What is a Subquery, and how does its execution efficiency compare to a Join?",
      a: `**Simple Answer**

A Subquery is a **query nested inside another SQL statement** (inside \`WHERE\`, \`FROM\`, or \`SELECT\`).

**Example**

\`\`\`sql
-- Subquery: Find employees earning more than the company average
SELECT name, salary 
FROM Employees 
WHERE salary > (SELECT AVG(salary) FROM Employees);
\`\`\`

**Subquery vs. JOIN Efficiency**

* **Modern Query Optimizers**: Modern engines (PostgreSQL, MySQL 8+) often rewrite non-correlated subqueries into JOINs automatically under the hood.
* **Correlated Subqueries**: Extremely slow compared to JOINs because the subquery re-executes once for every single row of the outer query (**O(n²)** loop!).
* **Readability**: Joins are generally faster and clearer for joining tables; subqueries shine for aggregations.

**Easy Trick to Remember**

Subquery = A question inside a question. "Who earns more than (the average salary)?"`
    },
    {
      id: 15,
      q: "What are Correlated Subqueries, and why do they cause significant loop bottlenecks?",
      a: `**Simple Answer**

A Correlated Subquery is a nested query that **references a column from the outer query**. Because it depends on the outer row, it **cannot run independently** — it must re-execute over and over again for every single row processed.

**The Bottleneck**

If the outer query has 10,000 rows, the inner subquery runs **10,000 times**!

\`\`\`sql
-- Runs once for EVERY SINGLE outer employee!
SELECT e1.name, e1.salary 
FROM Employees e1
WHERE e1.salary > (
    SELECT AVG(e2.salary) 
    FROM Employees e2 
    WHERE e2.department_id = e1.department_id -- dependency!
);
\`\`\`

**How to Fix It**

Replace it with a **Window Function** or an **INNER JOIN with a pre-aggregated subquery (CTE)**:
\`\`\`sql
-- O(n) instead of O(n²)!
WITH DeptAvg AS (
    SELECT department_id, AVG(salary) as avg_sal FROM Employees GROUP BY department_id
)
SELECT e.name FROM Employees e 
JOIN DeptAvg d ON e.department_id = d.department_id 
WHERE e.salary > d.avg_sal;
\`\`\`

**Easy Trick to Remember**

Correlated subquery = Asking the teacher a separate question for every single kid in class instead of once for the whole room.`
    },
    {
      id: 16,
      q: "What is a Database View, and what are its performance and security benefits?",
      a: `**Simple Answer**

A View is a **saved virtual table defined by a SQL query**. It does not store physical data; whenever you query the view, the database runs the underlying query on the fly.

**Key Benefits**

1. **Security & Column Hiding**: Give an external analyst access to \`vw_PublicEmployees\` which exposes \`name\` and \`department\`, while hiding sensitive columns like \`ssn\` and \`salary\`.
2. **Simplicity**: Hide complex 5-table JOINs behind a clean \`SELECT * FROM user_orders_summary\`.
3. **Consistency**: Ensure all team members use the exact same calculation logic (e.g., how "active monthly user" is defined).

**Performance Note**

Standard views have **no performance caching benefit** — they execute the underlying SQL fresh every time.

**Easy Trick to Remember**

View = A window with tinted glass. It shows you only the parts of the house you are allowed to see.`
    },
    {
      id: 17,
      q: "What is a Materialized View, and how does its caching mechanism work?",
      a: `**Simple Answer**

Unlike a standard virtual view, a **Materialized View physically saves (caches) the query results to disk** as an actual table.

**Why do we need it?**

If calculating a massive quarterly analytics report takes **45 seconds** over 50,000,000 rows, running it every time a user refreshes the dashboard is impossible. A Materialized View computes it once, stores the result, and serves future queries in **2 milliseconds**.

**The Refresh Mechanism**

Since data is cached, it becomes stale when underlying tables update. You must refresh it:
* \`REFRESH MATERIALIZED VIEW view_name;\`
* Can be scheduled via cron jobs (e.g., every midnight) or triggered automatically on changes.

**Summary Comparison**

* **Regular View**: Zero disk space, always 100% fresh, runs query every time.
* **Materialized View**: Uses disk space, can become stale, serves queries instantly.

**Easy Trick to Remember**

Regular View = Live stream camera. Materialized View = A saved screenshot taken earlier.`
    },
    {
      id: 18,
      q: "What is a Stored Procedure vs. a User-Defined Function (UDF)?",
      a: `**Simple Answer**

* **User-Defined Function (UDF)**: A calculation tool. Must return a value, cannot modify database state (no INSERT/UPDATE/DELETE), and can be used directly inside SQL statements (\`SELECT addTax(price) FROM orders\`).
* **Stored Procedure**: A pre-compiled batch of SQL statements and business logic. Can execute transactions, modify data, return multiple result sets, but **cannot** be called directly inside a \`SELECT\` statement.

**Comparison Table**

| Feature | Function (UDF) | Stored Procedure |
|---|---|---|
| Return Value | **Mandatory** (single value or table) | Optional (zero, one, or multiple) |
| Data Modification | Read-only (deterministic) | Can \`INSERT\`, \`UPDATE\`, \`DELETE\` |
| Transactions | Cannot use \`COMMIT\` / \`ROLLBACK\` | Fully manages transactions |
| Usage | Directly in \`SELECT\`, \`WHERE\` | Called using \`EXEC\` or \`CALL\` |

**Easy Trick to Remember**

Function = A calculator button (computes and returns a number). Stored Procedure = A scripted workflow macro (performs actions and saves changes).`
    },
    {
      id: 19,
      q: "What is a Database Trigger, and what are the major risks of using them in production?",
      a: `**Simple Answer**

A Trigger is a special stored procedure that **automatically fires in response to a database event** (such as \`BEFORE INSERT\`, \`AFTER UPDATE\`, or \`AFTER DELETE\` on a table).

**Good Production Uses**

* Audit logging (recording every price change into an \`audit_log\` table)
* Automatically updating a \`last_modified_at\` timestamp

**Major Production Risks**

1. **Hidden side-effects**: Code runs invisibly. A developer debugging an application bug doesn't know why a row mysteriously updated or failed.
2. **Performance lag**: A slow trigger slows down every single write transaction.
3. **Cascading / Recursive triggers**: Trigger A updates Table B, which fires Trigger B updating Table A (infinite loop deadlock!).
4. **Hard to test**: Business logic belongs in the application code where it can be unit tested, not scattered in database triggers.

**Easy Trick to Remember**

Trigger = A booby trap. It fires automatically when someone steps on the floor, but can easily blow up on your own team.`
    },
    {
      id: 20,
      q: "What is the structural purpose of Write-Ahead Logging (WAL) / Transaction Logs?",
      a: `**Simple Answer**

Write-Ahead Logging (WAL) is the technique where **changes are written to an append-only log file on disk BEFORE they are written to the actual database tables**.

**Why do we do it?**

Writing changes directly into scattered table B+ trees on disk requires slow **random I/O**. Appending changes to a WAL file is fast **sequential I/O**.

**How it provides crash recovery**

1. User sends an update.
2. The database appends the change to the WAL file on disk.
3. The database updates the row in RAM (Buffer Pool) and returns "Success!" to the user.
4. If power cuts immediately: upon reboot, the database replays the WAL log (**Redo log**) to restore any changes that didn't make it from RAM to the table files on disk.

**Key Points**

* Provides the **D (Durability)** in ACID
* Powers read replicas and Point-In-Time-Recovery (PITR)

**Easy Trick to Remember**

WAL = Writing down the receipt in the ledger before moving the heavy boxes in the warehouse.`
    },
    {
      id: 21,
      q: "Detail the four Transaction Isolation Levels and their trade-offs.",
      a: `**Simple Answer**

Transaction Isolation levels define **how isolated concurrent transactions are from each other**. Higher isolation eliminates concurrency bugs but decreases system throughput.

**The Four Levels (Lowest to Highest)**

1. **Read Uncommitted**: Can read uncommitted data from other transactions. Suffers from **Dirty Reads**.
2. **Read Committed**: Can only read data that has been committed. Prevents Dirty Reads, but allows **Non-Repeatable Reads**. (Default in Postgres, Oracle, SQL Server).
3. **Repeatable Read**: Guarantees that if you read a row twice in a transaction, the values will be identical. Prevents Non-Repeatable Reads, but allows **Phantom Reads** in some engines. (Default in MySQL InnoDB).
4. **Serializable**: Highest isolation. Transactions execute as if they ran strictly one after another in a single line. Eliminates all anomalies, but slowest performance.

**The Trade-off**

Safety vs. Concurrency. Higher levels lock more data and cause more query waiting.

**Easy Trick to Remember**

From low to high: Peek at drafts -> Read final print -> Lock the chapter -> Lock the entire library.`
    },
    {
      id: 22,
      q: "Explain 'Dirty Reads', 'Non-Repeatable Reads', and 'Phantom Reads' with scenarios.",
      a: `**Simple Answer**

These are the three classic concurrency bugs that happen when multiple transactions touch the same data at the same time:

**1. Dirty Read**
* Reading data from a transaction that hasn't committed yet and gets rolled back.
* *Scenario*: Alice updates balance to $500. Bob reads $500. Alice's transaction fails and rolls back to $0. Bob just made business decisions on fake money!

**2. Non-Repeatable Read**
* Reading the exact same row twice within a transaction and getting **different column values** because another transaction modified and committed it.
* *Scenario*: You read item price = $50. Another admin commits price = $60. You re-read the same item and see $60.

**3. Phantom Read**
* Running a range query twice and finding **new "phantom" rows** appeared because another transaction inserted and committed new records matching the criteria.
* *Scenario*: \`SELECT count(*) FROM Users WHERE age > 21\` returns 10. Another transaction inserts a 22-year-old. Your second query returns 11!

**Easy Trick to Remember**

Dirty = Reading rolled-back trash. Non-repeatable = Value changed under your feet. Phantom = New ghost rows popped into the list.`
    },
    {
      id: 23,
      q: "What is a Database Deadlock, and how does the engine automatically resolve it?",
      a: `**Simple Answer**

A Deadlock is an impasse where **Transaction A holds Lock 1 and waits for Lock 2, while Transaction B holds Lock 2 and waits for Lock 1**. Neither can proceed, and both wait forever.

**Visual Impasse**

\`\`\`text
Tx A (holds Row 1) -------- wants --------> Row 2
                              ▲               │
                              │            holds
                              │               ▼
Row 1 <-------- wants -------- Tx B (holds Row 2)
\`\`\`

**How the Engine Resolves It**

Modern database engines run a background **Deadlock Detection algorithm** (like cycle-detection on a Wait-For Graph) every few milliseconds:
1. It detects the circular loop.
2. It picks one transaction as the **"Deadlock Victim"** (usually the one that did the least work).
3. It aborts and **rolls back the victim transaction**, freeing its locks.
4. The other transaction finishes smoothly.
5. The aborted transaction receives an error and should retry.

**Easy Trick to Remember**

Deadlock = Two stubborn drivers refusing to back up on a one-lane bridge. The police tow one car away so traffic moves.`
    },
    {
      id: 24,
      q: "What is the functional difference between Shared Locks and Exclusive Locks?",
      a: `**Simple Answer**

* **Shared Lock (S-Lock / Read Lock)**: Acquired when reading data. Multiple transactions can hold Shared Locks on the same data at the same time (**Readers don't block Readers**).
* **Exclusive Lock (X-Lock / Write Lock)**: Acquired when writing or modifying data (\`INSERT\`, \`UPDATE\`, \`DELETE\`). Only **ONE** transaction can hold it; all other reads and writes are blocked.

**Compatibility Matrix**

| Current Lock | Can another get Shared Lock? | Can another get Exclusive Lock? |
|---|:---:|:---:|
| **Shared (Read)** | ✓ YES | ✗ NO |
| **Exclusive (Write)** | ✗ NO | ✗ NO |

**Real-Life Analogy**

* **Shared Lock**: A museum exhibit. 50 visitors can view the painting at the same time.
* **Exclusive Lock**: A bathroom stall. When one person locks it from the inside, nobody else can enter until they finish.

**Easy Trick to Remember**

Shared = Readers can share the book. Exclusive = Writer locks the door alone.`
    },
    {
      id: 25,
      q: "Compare DELETE, TRUNCATE, and DROP operations from an engine execution perspective.",
      a: `**Simple Answer**

All three remove data, but their speed, logging, and rollback capabilities are completely different:

**Comparison Table**

| Feature | DELETE | TRUNCATE | DROP |
|---|---|---|---|
| Level | DML (Data Manipulation) | DDL (Data Definition) | DDL (Data Definition) |
| Speed | **Slowest** (row by row) | **Fast** (deallocates pages) | **Instant** |
| WHERE clause | ✓ Supported | ✗ Not supported | ✗ Not supported |
| WAL Logging | Logs every single deleted row | Minimally logged (logs page deallocations) | Logs table schema removal |
| Rollback? | ✓ Can rollback | ✓ Can rollback (in Postgres/SQL Server) | ✗ Hard to rollback |
| Table Schema | Remains intact | Remains intact (empty table) | Completely deleted from existence |

**Under the Hood**

* \`DELETE\`: Scans each row, checks triggers, deletes row, writes WAL entry.
* \`TRUNCATE\`: Simply deallocates the data pages and resets the auto-increment counter to 1.
* \`DROP\`: Deletes both data pages and metadata from the database catalog.

**Easy Trick to Remember**

DELETE = Erasing names one by one with an eraser. TRUNCATE = Tearing out all pages of the notebook. DROP = Throwing the whole notebook into a fire.`
    },
    {
      id: 26,
      q: "What are the structural trade-offs between SQL (Relational) and NoSQL (Non-Relational) databases?",
      a: `**Simple Answer**

* **SQL**: Structured tables, rigid predefined schemas, strong ACID guarantees, and powerful relations via JOINs.
* **NoSQL**: Flexible dynamic schemas (documents, key-value, graphs, wide-column), horizontal scale-out design, and optimized for high-volume unstructured reads/writes.

**Comparison Table**

| Feature | SQL (Postgres, MySQL) | NoSQL (MongoDB, DynamoDB, Redis) |
|---|---|---|
| Schema | Rigid, fixed schema | Flexible, dynamic (JSON / Key-Value) |
| Scaling | **Vertical** (bigger CPU/RAM) | **Horizontal** (add more cheap servers) |
| Complex Queries | Powerful \`JOIN\`, aggregations | Simple key lookups, nested documents |
| Data Model | Relational tables | Document, Key-Value, Graph, Columnar |
| Best For | Financial apps, ERP, complex relationships | Real-time big data, gaming leaderboards, IoT |

**Interview Tip**

Never say "NoSQL is better than SQL" or vice-versa. State that modern architectures use **Polyglot Persistence**: Postgres for core financial transactions + Redis for caching + MongoDB for product catalogs.

**Easy Trick to Remember**

SQL = Structured Excel with strict rules. NoSQL = Folder of flexible JSON documents.`
    },
    {
      id: 27,
      q: "Explain Horizontal vs. Vertical Database Scaling and their architectural ceilings.",
      a: `**Simple Answer**

* **Vertical Scaling (Scale-Up)**: Making your existing server **bigger and stronger** (adding more CPU cores, RAM, and faster NVMe SSDs).
* **Horizontal Scaling (Scale-Out)**: Adding **more servers** to share the workload across a cluster.

**Architectural Ceilings (Limits)**

* **Vertical Ceiling**:
  - Hardware limit: You can only buy a server so big (e.g., 128 cores, 4TB RAM). Beyond that, no bigger hardware exists.
  - Cost becomes astronomical at the top tier.
  - Single Point of Failure: If that one monster machine dies, the whole app goes down.
* **Horizontal Ceiling**:
  - High architectural complexity (network latency, distributed transactions, data consistency, network partitions).
  - Cross-node joins become slow or impossible.

**Real-Life Analogy**

* Vertical = Hiring one bodybuilder to lift a giant boulder.
* Horizontal = Hiring a team of 10 workers to carry the load together.

**Easy Trick to Remember**

Vertical = Taller skyscraper. Horizontal = Building more suburban houses.`
    },
    {
      id: 28,
      q: "What is Database Sharding, and how does it distribute large datasets?",
      a: `**Simple Answer**

Sharding is the process of **horizontally partitioning a massive table across multiple independent physical database servers (shards)**, so no single database holds all the data.

**How it works**

You choose a **Shard Key** (e.g., \`user_id\`). A routing function directs traffic to the correct shard:
* \`shard_number = hash(user_id) % total_shards\`
* Users 1–1,000,000 live on Server 1.
* Users 1,000,001–2,000,000 live on Server 2.

**The Major Headaches of Sharding**

1. **Cross-Shard Joins**: Joining tables that live on different servers is extremely slow and requires application-level stitching.
2. **Rebalancing**: Adding a 5th shard requires migrating millions of rows.
3. **Hotspots**: If a celebrity (like Taylor Swift) is assigned to Shard 3, Shard 3 gets overloaded while others sit idle.

**Easy Trick to Remember**

Sharding = Dividing a 500-page book into 5 separate 100-page booklets so 5 people can read at the same time.`
    },
    {
      id: 29,
      q: "What is Database Replication (Leader-Follower / Master-Slave) architecture?",
      a: `**Simple Answer**

Replication means **keeping exact copies of your data across multiple database servers**. In a Leader-Follower architecture, one node handles all **WRITES**, and copies its changes to multiple follower nodes that handle **READS**.

**How it works**

1. Client sends an \`INSERT\` or \`UPDATE\` -> Directed to the **Leader (Primary)**.
2. The Leader writes to its WAL log and streams log entries to **Followers (Replicas)**.
3. Client sends a \`SELECT\` query -> Directed to any of the **Followers**.

\`\`\`text
         [ Client Writes ]               [ Client Reads ]
                 │                               │
                 ▼                               ▼
        ┌─────────────────┐             ┌─────────────────┐
        │  Leader (Write) │────stream──>│ Follower (Read) │
        └─────────────────┘             ├─────────────────┤
                                        │ Follower (Read) │
                                        └─────────────────┘
\`\`\`

**Benefits**

* **High Read Throughput**: Offload 95% of read queries from the primary server.
* **High Availability**: If the Leader crashes, one follower is automatically promoted to become the new Leader (Failover).

**The Challenge: Replication Lag**

Because replication is usually asynchronous, there is a tiny delay (milliseconds) before replicas update. A user might update their profile and refresh, but see old data!

**Easy Trick to Remember**

Replication = One author writes the manuscript, many printing presses print copies for readers.`
    },
    {
      id: 30,
      q: "What is the CAP Theorem, and why is it unavoidable in distributed database architectures?",
      a: `**Simple Answer**

The CAP Theorem states that a distributed data system can provide **at most TWO out of the following three guarantees** at the exact same time:
* **C - Consistency**: Every read receives the most recent write or an error.
* **A - Availability**: Every non-failing node returns a response (never an error or timeout).
* **P - Partition Tolerance**: The system continues operating even when network cables are cut between servers.

**Why Partition Tolerance (P) is Non-Negotiable**

In the real world, network cables will occasionally get cut, routers will reboot, and servers will drop packets. **Network partitions (P) are a physical reality of the internet**.

Therefore, when a network split occurs, you must choose between:
* **CP (Consistency + Partition Tolerance)**: Refuse to serve writes on disconnected nodes until network heals. Safe, but unavailable! (e.g., HBase, Zookeeper).
* **AP (Availability + Partition Tolerance)**: Allow nodes to keep accepting writes and reads. Available, but data temporarily goes out of sync! (e.g., Cassandra, DynamoDB, CouchDB).

**Easy Trick to Remember**

You cannot avoid network breaks. When the wire cuts, you choose: **Show correct data or show available data? You cannot do both.**`
    }
  ]
};
