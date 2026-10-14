export const sqlData = {
  title: "Structured Query Language",
  description:
    "Master query execution order, window functions, CTEs, indexing, query execution plans, normalization, partitioning, and SQL injection prevention.",
  icon: "table",
  questions: [
    {
      id: 1,
      q: "In what exact order does the SQL engine evaluate and execute a query's clauses?",
      a: `**Simple Answer**

Even though you write \`SELECT\` first, the SQL engine executes it almost **last**. The engine must first find where the tables are, filter rows, group them, and only then pick the requested columns.

**The True Execution Order**

1. **FROM / JOIN** — Locate and combine tables on disk
2. **WHERE** — Filter individual rows before grouping
3. **GROUP BY** — Group rows into summary buckets
4. **HAVING** — Filter grouped summary buckets
5. **SELECT** — Pick specific columns, compute expressions, assign aliases
6. **DISTINCT** — Remove duplicate output rows
7. **ORDER BY** — Sort final results
8. **LIMIT / OFFSET** — Paginate and take top N rows

**Why this matters in interviews**

It explains common errors! For example, you **cannot** use a column alias defined in \`SELECT\` inside your \`WHERE\` clause because \`WHERE\` runs before \`SELECT\` ever assigns that alias!

\`\`\`sql
-- ERROR: 'annual_salary' doesn't exist yet when WHERE executes!
SELECT salary * 12 AS annual_salary FROM Employees WHERE annual_salary > 100000;
\`\`\`

**Easy Trick to Remember**

**F**resh **W**ater **G**enerates **H**ealthy, **S**trong, **O**rganic **L**ife
(FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT)`
    },
    {
      id: 2,
      q: "What is the structural difference between the WHERE clause and the HAVING clause?",
      a: `**Simple Answer**

* **WHERE**: Filters **individual raw rows BEFORE** any grouping happens. Cannot use aggregate functions (like \`SUM()\`, \`AVG()\`).
* **HAVING**: Filters **summary groups AFTER** the \`GROUP BY\` clause has created buckets. Works directly with aggregate functions.

**Comparison**

| Feature | WHERE | HAVING |
|---|---|---|
| Timing | Executes *before* grouping | Executes *after* grouping |
| Operates on | Individual table rows | Aggregated group buckets |
| Aggregates | ✗ Cannot use \`SUM(val) > 10\` | ✓ Can use \`SUM(val) > 10\` |
| Indexes | Can utilize B+ tree indexes | Cannot use indexes directly |

**Example**

\`\`\`sql
SELECT department_id, AVG(salary) 
FROM Employees
WHERE status = 'ACTIVE'               -- 1. Filter raw rows first!
GROUP BY department_id
HAVING AVG(salary) > 80000;           -- 2. Filter aggregated groups!
\`\`\`

**Easy Trick to Remember**

WHERE filters individual people entering the stadium; HAVING filters whole teams based on their total score.`
    },
    {
      id: 3,
      q: "What is a Window Function, and how does it differ from a standard GROUP BY aggregation?",
      a: `**Simple Answer**

A **GROUP BY** collapses multiple rows into a single summary row. A **Window Function** performs calculations across related rows but **keeps every individual row intact** in the output.

**Visual Difference**

* **GROUP BY**: 100 employee rows -> collapsed into 4 department summary rows.
* **Window Function**: 100 employee rows -> still 100 output rows, with an extra column showing their department's average or rank!

**Example**

\`\`\`sql
SELECT 
    name, 
    department, 
    salary,
    -- Keeps all rows while showing department average next to each employee!
    AVG(salary) OVER(PARTITION BY department) AS dept_avg_salary
FROM Employees;
\`\`\`

**Key Syntax**

Always accompanied by the \`OVER()\` clause, which can contain:
* \`PARTITION BY\` (like GROUP BY for the window)
* \`ORDER BY\` (for running totals or ranks)

**Easy Trick to Remember**

GROUP BY squashes a deck of cards into a single pile; Window Function writes a note on the back of each card without squashing.`
    },
    {
      id: 4,
      q: "Break down the exact functional difference between ROW_NUMBER(), RANK(), and DENSE_RANK().",
      a: `**Simple Answer**

All three assign rank numbers to ordered rows, but they handle **ties (identical values)** differently:

* **ROW_NUMBER()**: Strictly consecutive unique numbers (1, 2, 3, 4). Ignores ties.
* **RANK()**: Gives ties the same rank, but **skips subsequent numbers** (1, 2, 2, **4**).
* **DENSE_RANK()**: Gives ties the same rank, and **never skips numbers** (1, 2, 2, **3**).

**Comparison Table for Scores: 100, 90, 90, 80**

| Score | ROW_NUMBER() | RANK() | DENSE_RANK() |
|---|:---:|:---:|:---:|
| 100 | 1 | 1 | 1 |
| 90 | 2 | **2** | **2** |
| 90 | 3 | **2** | **2** |
| 80 | 4 | **4** (skipped 3!) | **3** (no skip!) |

**Classic Interview Problem: "Find the 2nd Highest Salary"**

Always use \`DENSE_RANK()\`! If two people tie for the highest salary, \`RANK()\` would make the next salary #3, causing your query to return no 2nd place!

**Easy Trick to Remember**

Row_Number = Counts rows blindly. Rank = Olympic medals (skips spots on ties). Dense_Rank = Packed dense (no skipped gaps).`
    },
    {
      id: 5,
      q: "What are the LEAD() and LAG() analytical window functions used for?",
      a: `**Simple Answer**

* **LAG()**: Peeks at data from the **previous row** without needing a self-join.
* **LEAD()**: Peeks at data from the **subsequent (next) row**.

**Real-World Use Cases**

* Calculating Month-over-Month (MoM) revenue growth
* Finding the time elapsed between consecutive user clicks
* Detecting sudden temperature drops or price changes

**Example: Month-over-Month Revenue Growth**

\`\`\`sql
SELECT 
    month,
    revenue,
    LAG(revenue, 1) OVER (ORDER BY month) AS prev_month_revenue,
    revenue - LAG(revenue, 1) OVER (ORDER BY month) AS mom_growth
FROM MonthlySales;
\`\`\`

**Default Values**

If there is no previous row (e.g., the very first month), \`LAG()\` returns \`NULL\`, or a custom default you provide: \`LAG(revenue, 1, 0)\`.

**Easy Trick to Remember**

LAG looks backwards (lagging behind). LEAD looks forwards (leading ahead).`
    },
    {
      id: 6,
      q: "What is a Common Table Expression (CTE), and when is it preferred over a Subquery?",
      a: `**Simple Answer**

A CTE is a **temporary, named result set** defined using the \`WITH\` keyword that exists only for the duration of a single query. It is essentially a clean, readable virtual table.

**Why CTE is preferred over Subqueries**

1. **Readability**: Reads top-to-bottom like human logic, rather than deeply nested Russian-doll subqueries.
2. **Reusability**: You can reference the same CTE multiple times within the same query without retyping it.
3. **Modularity**: Allows you to break complex business reports into distinct logical steps.

**Example**

\`\`\`sql
WITH HighEarningDepts AS (
    SELECT department_id, AVG(salary) as avg_sal 
    FROM Employees 
    GROUP BY department_id 
    HAVING AVG(salary) > 90000
)
SELECT e.name, e.salary, h.avg_sal 
FROM Employees e
JOIN HighEarningDepts h ON e.department_id = h.department_id;
\`\`\`

**Easy Trick to Remember**

CTE = Giving a temporary nickname to a math equation so you don't have to rewrite it 5 times.`
    },
    {
      id: 7,
      q: "What is a Recursive CTE, and what is its standard engineering use case?",
      a: `**Simple Answer**

A Recursive CTE is a CTE that **references itself**, repeatedly executing until a stopping condition is met.

**Standard Engineering Use Case**

Navigating **hierarchical or tree-structured data**:
* Organizational charts (Find all employees reporting directly or indirectly to the CEO)
* Category trees (Electronics -> Computers -> Laptops -> Gaming Laptops)
* Graph pathfinding (Find all connecting flights between City A and City B)

**Structure of a Recursive CTE**

\`\`\`sql
WITH RECURSIVE OrgChart AS (
    -- 1. Anchor Member (Base Case: Start with the CEO)
    SELECT emp_id, name, manager_id, 1 AS level
    FROM Employees WHERE manager_id IS NULL

    UNION ALL

    -- 2. Recursive Member (Join back to OrgChart!)
    SELECT e.emp_id, e.name, e.manager_id, o.level + 1
    FROM Employees e
    JOIN OrgChart o ON e.manager_id = o.emp_id
)
SELECT * FROM OrgChart ORDER BY level;
\`\`\`

**Easy Trick to Remember**

Recursive CTE = Starting at the trunk of a tree and climbing out branch by branch until you reach all the leaves.`
    },
    {
      id: 8,
      q: "What is the difference between UNION and UNION ALL, and what are the performance impacts?",
      a: `**Simple Answer**

Both combine the result sets of two queries into a single list, but:
* **UNION**: Combines rows and **removes duplicates** (requires an expensive sort/hash).
* **UNION ALL**: Combines rows and **keeps all duplicates**. Much faster!

**Performance Impact**

\`UNION\` forces the database engine to perform a **sort-and-distinct operation** in memory or on temporary disk space to identify and strip duplicates. \`UNION ALL\` simply stitches the two sets together immediately.

\`\`\`text
Query A: [ 1, 2 ]
Query B: [ 2, 3 ]

UNION:     [ 1, 2, 3 ]     (Slow: sorts & removes duplicate 2)
UNION ALL: [ 1, 2, 2, 3 ]  (Blazing fast: simply appends)
\`\`\`

**Rule of Thumb**

Always default to **UNION ALL** unless business requirements explicitly dictate that duplicates must be eliminated, or if you already know the two sets are completely disjoint.

**Easy Trick to Remember**

UNION = Strict party bouncer (no twin duplicates allowed). UNION ALL = Welcomes everybody including identical twins.`
    },
    {
      id: 9,
      q: "What happens when you compare a value against NULL using standard equality operators (= or !=)?",
      a: `**Simple Answer**

The comparison evaluates to **UNKNOWN (Three-Valued Logic)**, never \`TRUE\` or \`FALSE\`! In SQL, \`WHERE x = NULL\` will **never match any rows**, even rows where x is NULL!

**Why?**

In SQL, \`NULL\` does not mean "zero" or "empty string". It means **"unknown / missing data"**.
Is an unknown value equal to another unknown value? We don't know! Hence:
* \`NULL = NULL\` -> **UNKNOWN**
* \`NULL != 5\` -> **UNKNOWN**
* \`10 + NULL\` -> **NULL**

**The Correct Way to Check**

Always use the dedicated operators:
* \`WHERE column_name IS NULL\`
* \`WHERE column_name IS NOT NULL\`

**Easy Trick to Remember**

NULL is a black mystery box. You can't say two mystery boxes have the same contents; you can only ask: "IS it a mystery box?"`
    },
    {
      id: 10,
      q: "What does the COALESCE() function do, and how does it handle fallback parameters?",
      a: `**Simple Answer**

\`COALESCE(val1, val2, val3, ...)\` evaluates its arguments from left to right and returns the **very first non-NULL value** it encounters.

**Example**

\`\`\`sql
-- Fallback chain: Show mobile; if null, show home phone; if null, show 'N/A'
SELECT name, COALESCE(mobile_phone, home_phone, work_phone, 'N/A') AS contact
FROM Users;
\`\`\`

**COALESCE vs. IFNULL / ISNULL**

* \`COALESCE()\` is standard ANSI SQL and works in every database (Postgres, MySQL, Oracle, SQL Server, SQLite).
* Accepts an unlimited number of fallback parameters.
* Short-circuits: stops evaluating as soon as it finds the first non-NULL value.

**Common Use Case**

Preventing \`NULL\` from corrupting mathematical calculations:
\`\`\`sql
-- If bonus is NULL, treat it as 0
SELECT salary + COALESCE(bonus, 0) AS total_compensation FROM Employees;
\`\`\`

**Easy Trick to Remember**

COALESCE = A line of backup plans. "Try Plan A; if not available, try Plan B; if not, Plan C."`
    },
    {
      id: 11,
      q: "Explain the performance optimization technique known as Index Covering.",
      a: `**Simple Answer**

A **Covering Index** is an index that contains **every single column needed by a query** (both the filtered columns and the selected columns).

**Why is it blazingly fast?**

Normally, an index lookup finds matching row pointers in the index tree, and then makes expensive secondary trips to disk to fetch the rest of the columns (**Bookmark Lookup / Table Access**).

With a Covering Index, the database gets **100% of the required data directly from the index tree** and NEVER touches the actual table on disk!

\`\`\`sql
-- Query:
SELECT user_id, email, status FROM Users WHERE status = 'ACTIVE';

-- Covering Index:
CREATE INDEX idx_users_status_covering ON Users(status) INCLUDE (user_id, email);
\`\`\`

**Performance Gain**

Can make large queries **5x to 50x faster** by eliminating random table disk I/O.

**Easy Trick to Remember**

Covering Index = The index card has both the book title and the summary written on it, so you never have to walk into the library stacks.`
    },
    {
      id: 12,
      q: "What is an Execution Plan, and how do you use it to fix a slow query?",
      a: `**Simple Answer**

An Execution Plan is a **step-by-step roadmap generated by the database query optimizer** showing exactly how it intends to execute your query (which indexes it uses, join algorithms, and estimated costs).

**How to generate it**

Prefix your query with \`EXPLAIN\` or \`EXPLAIN ANALYZE\`:
\`\`\`sql
EXPLAIN ANALYZE SELECT * FROM Orders WHERE customer_id = 42;
\`\`\`

**Red Flags to Look For**

1. **Seq Scan (Sequential Scan / Full Table Scan)**: Reading all 10,000,000 rows because an index is missing.
2. **High Cost / High Actual Time**: Steps taking the bulk of milliseconds.
3. **Rows Estimate Mismatch**: Optimizer guessed 5 rows, but actual was 500,000 rows (indicates outdated table statistics).
4. **Nested Loop on large tables**: Might need a Hash Join instead.

**How to Fix Slow Queries**

* Add missing B+ Tree indexes for filtered columns
* Remove functions wrapping indexed columns (\`WHERE YEAR(created_at) = 2025\` breaks indexes; use date ranges instead!)
* Run \`ANALYZE tablename\` to refresh optimizer statistics.

**Easy Trick to Remember**

Execution Plan = An X-ray of your query showing exactly where the performance bone is broken.`
    },
    {
      id: 13,
      q: "What is the difference between a Correlated and a Non-Correlated Subquery?",
      a: `**Simple Answer**

* **Non-Correlated Subquery**: Independent. Runs **once** in total. Its result is handed to the outer query.
* **Correlated Subquery**: Dependent on the outer query's current row. Runs **once per row** of the outer query (like a nested \`for\` loop).

**Visual Comparison**

\`\`\`sql
-- Non-Correlated (Runs ONCE: subquery finds company avg = $60,000)
SELECT name, salary FROM Employees WHERE salary > (SELECT AVG(salary) FROM Employees);

-- Correlated (Runs 1,000 times for 1,000 employees! references e.dept_id)
SELECT name FROM Employees e 
WHERE salary > (SELECT AVG(salary) FROM Employees WHERE dept_id = e.dept_id);
\`\`\`

**Performance**

* Non-Correlated: **O(n)** time.
* Correlated: **O(n × m)** or **O(n²)** time — major production bottleneck!

**Easy Trick to Remember**

Non-correlated = An independent contractor. Correlated = A back-seat driver shouting on every turn.`
    },
    {
      id: 14,
      q: "What is the operational difference between the EXISTS operator and the IN operator?",
      a: `**Simple Answer**

* **IN**: Gathers all matching values from the subquery into a list first, then checks if the outer value exists in that list.
* **EXISTS**: Returns a boolean (\`TRUE\` or \`FALSE\`). It uses **short-circuit evaluation**: the instant it finds one single matching record, it stops scanning!

**Operational Differences**

1. **Short-Circuiting**: \`EXISTS\` is usually faster when the subquery table is massive because it stops searching upon the first match.
2. **NULL Handling Danger**: If a subquery returns even a single \`NULL\`, \`NOT IN\` will fail to return any rows! \`NOT EXISTS\` handles NULLs safely and correctly.

**Example**

\`\`\`sql
-- Best practice: EXISTS short-circuits instantly on match
SELECT c.name FROM Customers c
WHERE EXISTS (
    SELECT 1 FROM Orders o WHERE o.customer_id = c.id
);
\`\`\`

**Interview Tip**

Always prefer \`NOT EXISTS\` over \`NOT IN\` because of \`NOT IN\`'s dangerous three-valued logic behavior with NULLs.

**Easy Trick to Remember**

IN reads the entire passenger manifest; EXISTS checks if at least one passenger is aboard and immediately gives a thumbs up.`
    },
    {
      id: 15,
      q: "Explain the concept of Database Partitioning and its primary benefits.",
      a: `**Simple Answer**

Partitioning is the technique of **splitting a huge single table into smaller, manageable physical chunks (partitions)** on the same server, while applications continue to interact with it as a single logical table.

**Primary Methods**

* **Range Partitioning**: By date ranges (e.g., one partition per month / year).
* **List Partitioning**: By specific lists of values (e.g., Country = 'US', 'UK', 'IN').
* **Hash Partitioning**: Distributing rows evenly using a hash of the ID.

**Primary Benefits**

1. **Partition Pruning**: If you query \`WHERE order_date = '2025-01-15'\`, the engine skips all other 50 partitions and scans only January 2025!
2. **Instant Deletion**: To purge 5-year-old audit logs, drop the partition (\`DROP TABLE logs_2020\`) in 2 milliseconds instead of running an agonizing multi-hour \`DELETE\` query.

**Easy Trick to Remember**

Partitioning = Dividing a giant tax filing cabinet into labeled year-by-year drawers.`
    },
    {
      id: 16,
      q: "What is a Cross Join, and what is its performance risk?",
      a: `**Simple Answer**

A CROSS JOIN produces the **Cartesian product** of two tables, matching every row of Table A with every single row of Table B (Result Count = \`Rows(A) × Rows(B)\`).

**The Performance Risk**

If Table A has 50,000 products and Table B has 50,000 stores, an accidental cross join outputs **2,500,000,000 rows**, causing massive memory spikes, disk thrashing, and server timeouts.

**Valid Production Use Case**

* Matrix generation: Generating combinations of all sizes \`[S, M, L, XL]\` with all colors \`[Red, Blue, Green]\` for product SKUs.

**Common Mistake**

Writing old-style comma syntax without a WHERE condition:
\`\`\`sql
-- Accidents happen here:
SELECT * FROM TableA, TableB; -- Accidental Cross Join!
\`\`\`

**Easy Trick to Remember**

Cross Join = Multiplication table. 100 rows × 100 rows = 10,000 rows.`
    },
    {
      id: 17,
      q: "What is a Self-Join, and what is a common production engineering use case?",
      a: `**Simple Answer**

A Self-Join joins a **table with itself** by using distinct aliases to treat the table as two virtual entities.

**Common Use Case: Manager & Employee Reporting**

When the employee and their manager both live inside the same \`Employees\` table:

\`\`\`sql
SELECT 
    emp.name AS EmployeeName, 
    mgr.name AS ManagerName
FROM Employees emp
LEFT JOIN Employees mgr ON emp.manager_id = mgr.id;
\`\`\`

**Other Engineering Use Cases**

* Finding users registered from the exact same IP address
* Comparing month-to-month sequential records without window functions
* Identifying duplicate rows based on matched names

**Easy Trick to Remember**

Self-Join = Two name tags for the same party, matching who invited whom.`
    },
    {
      id: 18,
      q: "What is the difference between a Star Schema and a Snowflake Schema in data warehousing?",
      a: `**Simple Answer**

Both are dimensional modeling designs for data warehouses (OLAP):
* **Star Schema**: A central **Fact Table** surrounded by **denormalized Dimension Tables**. Looks like a star ⭐.
* **Snowflake Schema**: Same central Fact Table, but **Dimension Tables are normalized** into smaller sub-dimensions. Looks like a complex snowflake snowflake.

**Comparison**

| Feature | Star Schema | Snowflake Schema |
|---|---|---|
| Normalization | Denormalized | Fully Normalized |
| Query Complexity | Simple, few JOINs | Complex, many JOINs |
| Read Performance | **Faster** (optimized for reporting) | Slower (extra joins needed) |
| Maintenance | Redundant data, larger storage | Clean, zero redundancy |

**Industry Standard**

Data warehouses (BigQuery, Snowflake, Redshift) prioritize query speed and analyst simplicity over disk space, making **Star Schema** the overwhelmingly preferred choice.

**Easy Trick to Remember**

Star Schema = Fast and simple like a star. Snowflake Schema = Intricate, multi-layered branching like ice crystals.`
    },
    {
      id: 19,
      q: "What is a Surrogate Key, and why is it preferred over a Natural Key in database design?",
      a: `**Simple Answer**

* **Natural Key**: A real-world attribute that is already unique (e.g., SSN, Email, ISBN).
* **Surrogate Key**: An artificial, meaningless unique identifier created by the database (e.g., auto-increment \`id INT\` or \`UUID\`).

**Why Surrogate Keys are Preferred**

1. **Real-world data changes**: A user's email address or name can change. Updating a Natural Primary Key requires updating thousands of foreign keys across child tables!
2. **Performance**: Compact 4-byte or 8-byte integers make B+ Tree indexes tiny, cache-friendly, and blazing fast compared to wide string columns like email.
3. **Privacy**: Natural keys like Social Security Numbers shouldn't be exposed across foreign keys and URL parameters.

**Easy Trick to Remember**

Natural Key = Your real-world legal name (can change upon marriage). Surrogate Key = Your student ID number (forever fixed).`
    },
    {
      id: 20,
      q: "How do you securely prevent SQL Injection vulnerabilities in web applications?",
      a: `**Simple Answer**

Prevent SQL Injection by using **Parameterized Queries (Prepared Statements)** or modern ORMs. **Never concatenate raw user strings directly into SQL queries!**

**The Attack**

\`\`\`javascript
// VULNERABLE: Direct string concatenation
const query = "SELECT * FROM users WHERE user = '" + input + "'";
// If input is: ' OR '1'='1
// Query becomes: SELECT * FROM users WHERE user = '' OR '1'='1' (Bypasses login!)
\`\`\`

**The Fix: Prepared Statements**

\`\`\`javascript
// SECURE: Database treats input strictly as raw data, never executable code!
const query = "SELECT * FROM users WHERE user = $1";
await db.query(query, [input]);
\`\`\`

**Defense in Depth Rules**

1. Use **Parameterized queries** 100% of the time
2. Use ORMs (Prisma, TypeORM, Hibernate) properly
3. Enforce **Least Privilege** on database users (web app shouldn't connect as \`root\`)
4. Validate and sanitize inputs

**Easy Trick to Remember**

Parameterized query = Handing text to the database in a sealed plastic bag so it can never be mistaken for code instructions.`
    },
    {
      id: 21,
      q: "What is the purpose of the GROUPING SETS clause in analytical queries?",
      a: `**Simple Answer**

\`GROUPING SETS\` allows you to calculate **multiple distinct GROUP BY aggregations in one single SQL query**, instead of writing multiple queries stitched together with \`UNION ALL\`.

**Example**

Suppose you want sales by \`(Region, Year)\`, sales by \`Region\` alone, and grand total sales:

\`\`\`sql
SELECT region, year, SUM(amount)
FROM Sales
GROUP BY GROUPING SETS (
    (region, year),  -- Aggregation 1
    (region),        -- Aggregation 2
    ()               -- Grand Total!
);
\`\`\`

**Related Analytical Extensions**

* **ROLLUP**: Generates hierarchical sub-totals (e.g., Country -> State -> City -> Total).
* **CUBE**: Generates all possible permutations of groupings.

**Performance Benefit**

Scans the base table **only once** instead of scanning it 3 separate times via \`UNION ALL\`.

**Easy Trick to Remember**

Grouping Sets = A multi-combo aggregation coupon.`
    },
    {
      id: 22,
      q: "What is a Semi-Join and an Anti-Join, and how do you implement them?",
      a: `**Simple Answer**

* **Semi-Join**: Returns rows from the first table that have **at least one match** in the second table, but *without duplicating rows or returning columns from the second table*.
* **Anti-Join**: Returns rows from the first table that have **ZERO matches** in the second table.

**How to Implement in SQL**

* **Semi-Join**: Implemented using \`EXISTS\` or \`IN\`:
\`\`\`sql
-- Customers who placed at least one order (no duplicate customers!)
SELECT * FROM Customers c WHERE EXISTS (SELECT 1 FROM Orders o WHERE o.cust_id = c.id);
\`\`\`
* **Anti-Join**: Implemented using \`NOT EXISTS\` or \`LEFT JOIN ... WHERE right.id IS NULL\`:
\`\`\`sql
-- Customers who NEVER placed any orders:
SELECT c.* FROM Customers c 
LEFT JOIN Orders o ON c.id = o.cust_id 
WHERE o.cust_id IS NULL;
\`\`\`

**Easy Trick to Remember**

Semi-Join = "Show me members who attended." Anti-Join = "Show me members who were absent."`
    },
    {
      id: 23,
      q: "How does the ROWS BETWEEN frame specification work inside an OVER() window clause?",
      a: `**Simple Answer**

\`ROWS BETWEEN\` defines the **exact sub-window of rows (the frame)** around the current row used to compute moving averages, rolling sums, or running totals.

**Classic Example: 3-Day Moving Average**

\`\`\`sql
SELECT 
    date, 
    daily_revenue,
    AVG(daily_revenue) OVER (
        ORDER BY date
        ROWS BETWEEN 2 PRECEDING AND CURRENT ROW -- Last 2 days + today!
    ) AS three_day_moving_avg
FROM DailySales;
\`\`\`

**Frame Boundary Keywords**

* \`UNBOUNDED PRECEDING\`: From the very first row of the partition
* \`n PRECEDING\`: n rows before current
* \`CURRENT ROW\`: The current row being evaluated
* \`n FOLLOWING\`: n rows after current
* \`UNBOUNDED FOLLOWING\`: To the very end of partition

**Easy Trick to Remember**

ROWS BETWEEN = A sliding physical frame around your finger as you move down the page.`
    },
    {
      id: 24,
      q: "What is a Collation in SQL databases, and why does it matter for string comparisons?",
      a: `**Simple Answer**

A Collation is a **set of rules that determines how character data is sorted and compared** (handling case-sensitivity, accents, and language-specific alphabets).

**Why it matters**

Depending on collation settings:
* \`'apple' = 'APPLE'\` -> Evaluates to **TRUE** in case-insensitive collation (\`utf8_general_ci\`), but **FALSE** in case-sensitive collation (\`utf8_bin\` or \`en_US.UTF-8\`).
* Sorting German \`ä\` vs \`ae\` or Spanish \`ll\` depends on locale rules.

**Common Suffixes in MySQL/SQL Server**

* \`_ci\`: Case-Insensitive (\`A\` equals \`a\`)
* \`_cs\`: Case-Sensitive (\`A\` does not equal \`a\`)
* \`_ai\` / \`_as\`: Accent-Insensitive / Accent-Sensitive (\`e\` vs \`é\`)

**Easy Trick to Remember**

Collation = The linguistic rulebook telling the database whether capital letters and accent marks count as equal.`
    },
    {
      id: 25,
      q: "What is a Correlated Update, and how does it execute?",
      a: `**Simple Answer**

A Correlated Update is an \`UPDATE\` statement where the **new values are calculated dynamically using data from another table** via a correlated subquery or a join.

**Example**

Update customer tier based on total historical spending:

\`\`\`sql
UPDATE Customers c
SET tier = (
    SELECT CASE 
        WHEN SUM(total_amount) > 10000 THEN 'PLATINUM'
        WHEN SUM(total_amount) > 5000 THEN 'GOLD'
        ELSE 'SILVER'
    END
    FROM Orders o 
    WHERE o.customer_id = c.id
);
\`\`\`

**Performance Warning**

The subquery runs once per row updated. For large tables, prefer updating via an \`UPDATE ... JOIN\` or \`MERGE\` statement to avoid slow row-by-row scans.

**Easy Trick to Remember**

Correlated Update = Updating employee badges by looking up their current boss on each step.`
    },
    {
      id: 26,
      q: "Explain the difference between PIVOT and UNPIVOT operations.",
      a: `**Simple Answer**

* **PIVOT**: Transforms **Rows into Columns** (turns tall, narrow data into wide, summarized tables for reporting).
* **UNPIVOT**: Transforms **Columns into Rows** (turns wide tables into tall, normalized tables).

**Visual Transformation**

\`\`\`text
-- Original (Tall Data):
Year | Quarter | Sales
2025 | Q1      | 100
2025 | Q2      | 200

-- PIVOT (Wide Data):
Year | Q1  | Q2
2025 | 100 | 200
\`\`\`

**Standard SQL Equivalent**

If your SQL engine doesn't have a native \`PIVOT\` keyword, achieve it using conditional aggregation:
\`\`\`sql
SELECT 
    year,
    SUM(CASE WHEN quarter = 'Q1' THEN sales ELSE 0 END) AS Q1,
    SUM(CASE WHEN quarter = 'Q2' THEN sales ELSE 0 END) AS Q2
FROM Sales
GROUP BY year;
\`\`\`

**Easy Trick to Remember**

Pivot = Rotate 90 degrees from vertical list to horizontal summary table.`
    },
    {
      id: 27,
      q: "What is a Self-Referencing Foreign Key, and what structural model does it create?",
      a: `**Simple Answer**

A Self-Referencing Foreign Key is a column in a table that points directly back to the **Primary Key of the exact same table**. It creates a **Tree or Recursive Hierarchy model**.

**Classic Examples**

1. **Employee Hierarchy**: \`manager_id\` references \`employee_id\` in the same \`Employees\` table.
2. **Comment Threads**: \`parent_comment_id\` references \`comment_id\` in a \`Comments\` table (for Reddit-style nested replies).
3. **E-commerce Categories**: \`parent_category_id\` references \`category_id\` (Electronics -> Audio -> Headphones).

**Schema Definition**

\`\`\`sql
CREATE TABLE Comments (
    comment_id INT PRIMARY KEY,
    post_id INT NOT NULL,
    parent_comment_id INT NULL,
    comment_text TEXT,
    FOREIGN KEY (parent_comment_id) REFERENCES Comments(comment_id)
);
\`\`\`

**Easy Trick to Remember**

Self-referencing key = A family tree stored in a single guestbook.`
    },
    {
      id: 28,
      q: "What is the purpose of Database Statistics, and how do they impact the Query Optimizer?",
      a: `**Simple Answer**

Database Statistics are **metadata snapshots describing the volume, distribution, and uniqueness (cardinality) of data** inside table columns. The Cost-Based Query Optimizer relies entirely on these statistics to choose the fastest execution plan.

**What Statistics Tell the Optimizer**

* How many total rows are in the table?
* How many distinct values exist in column X?
* Data distribution histograms (are 95% of orders marked 'COMPLETED'?).

**What Happens When Statistics are Stale?**

If a table had 10 rows when statistics were gathered, but now has 10,000,000 rows:
* The optimizer still thinks the table has 10 rows!
* It chooses a slow **Nested Loop Join** and a **Sequential Table Scan** instead of an Index Scan and Hash Join.
* Query time balloons from 5 milliseconds to 30 seconds!

**The Fix**

Run \`ANALYZE tablename;\` to refresh statistics.

**Easy Trick to Remember**

Statistics = The GPS traffic map. If the map is 3 days old, it will send you directly into a huge traffic jam.`
    },
    {
      id: 29,
      q: "Explain the architectural optimization technique known as Horizontal Partitioning vs. Sharding.",
      a: `**Simple Answer**

* **Horizontal Partitioning**: Splitting a table into multiple smaller sub-tables **on the same physical database instance**.
* **Database Sharding**: Distributing partitions across **multiple independent physical database servers** across the network.

**Comparison**

| Feature | Horizontal Partitioning | Sharding |
|---|---|---|
| Infrastructure | Single database server / storage | Multiple independent servers (nodes) |
| Managed By | Database engine automatically | Application logic or sharding middleware |
| ACID Transactions | Full native ACID support | Distributed transactions (complex, slow) |
| Cross-partition JOINs | Handled natively by engine | Hard, slow, or unsupported |
| Scale Limit | Bound by single machine hardware | Virtually unlimited horizontal scale |

**Easy Trick to Remember**

Partitioning = Dividing clothes into different drawers in the same wardrobe. Sharding = Storing clothes in wardrobes across 3 different houses.`
    },
    {
      id: 30,
      q: "What is the structural meaning of an Upsert, and how is it implemented in standard SQL?",
      a: `**Simple Answer**

An **Upsert** is an atomic operation that **Inserts a new row if it doesn't exist, or Updates the existing row if it already exists** (based on a unique key conflict).

**Implementation in PostgreSQL / SQLite**

Using \`ON CONFLICT\`:
\`\`\`sql
INSERT INTO UserSettings (user_id, theme, notifications)
VALUES (101, 'dark', true)
ON CONFLICT (user_id) 
DO UPDATE SET theme = EXCLUDED.theme, notifications = EXCLUDED.notifications;
\`\`\`

**Implementation in MySQL**

Using \`ON DUPLICATE KEY UPDATE\`:
\`\`\`sql
INSERT INTO UserSettings (user_id, theme)
VALUES (101, 'dark')
ON DUPLICATE KEY UPDATE theme = VALUES(theme);
\`\`\`

**ANSI SQL Standard: MERGE Statement**

\`\`\`sql
MERGE INTO TargetTable t USING SourceTable s ON t.id = s.id
WHEN MATCHED THEN UPDATE SET t.val = s.val
WHEN NOT MATCHED THEN INSERT (id, val) VALUES (s.id, s.val);
\`\`\`

**Why it matters**

Prevents race conditions where two threads try to insert the same record simultaneously.

**Easy Trick to Remember**

Upsert = **Up**date or in**sert** in one shot.`
    }
  ]
};
