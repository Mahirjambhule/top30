export const backendData = {
  title: "Backend & REST APIs",
  description:
    "Master RESTful architecture, HTTP methods, status codes, JWT authentication, CORS, rate limiting, pagination, API Gateways, Webhooks, Message Queues, and production debugging.",
  icon: "server",
  questions: [
    {
      id: 1,
      q: "What does REST stand for, and what are its core architectural constraints?",
      a: `**Simple Answer**

REST stands for **Representational State Transfer**. It is an architectural style (not a protocol) for building lightweight, scalable web APIs using standard HTTP methods.

**The 6 Core Architectural Constraints**

1. **Client-Server Architecture**: The UI client and backend data storage are completely separated and evolve independently.
2. **Statelessness**: Every request from client to server must contain all information needed to understand the request. The server stores zero session state between calls.
3. **Cacheability**: Server responses must define themselves as cacheable or non-cacheable to improve network efficiency.
4. **Uniform Interface**: Resources are identified via standard URIs (\`/users/123\`) using standard HTTP verbs (\`GET\`, \`POST\`, \`DELETE\`).
5. **Layered System**: The client cannot tell whether it is connected directly to the end server or to an intermediary proxy or load balancer.
6. **Code on Demand (Optional)**: Servers can temporarily extend client functionality by transferring executable code (e.g., JavaScript).

**Easy Trick to Remember**

REST = A set of etiquette rules for computers exchanging data over HTTP.`
    },
    {
      id: 2,
      q: "What is an API Resource, and how should URIs be designed cleanly?",
      a: `**Simple Answer**

A Resource is any **entity or concept exposed by your API** (e.g., a User, an Order, a Product). URIs (Uniform Resource Identifiers) are the clean web addresses used to access those resources.

**Best Practice URI Design Rules**

1. **Use NOUNS, not verbs**:
   - ✗ Bad: \`/getUsers\`, \`/createNewOrder\`, \`/deleteProduct/4\`
   - ✓ Good: \`GET /users\`, \`POST /orders\`, \`DELETE /products/4\` (the HTTP method represents the verb!).
2. **Use PLURAL nouns**:
   - ✓ \`/users/42\`, \`/orders\`, \`/products\`
3. **Use nesting for relationships**:
   - Get orders belonging to user 5: \`GET /users/5/orders\`
4. **Use query parameters for filtering, sorting, and pagination**:
   - \`GET /products?category=electronics&sort=price_asc&page=2\`
5. **Use lowercase and hyphens**:
   - ✓ \`/user-profiles\` (not camelCase or underscores).

**Easy Trick to Remember**

The URI is the **noun** (the target box); the HTTP method is the **verb** (what you do to the box).`
    },
    {
      id: 3,
      q: "Explain HTTP Safe Methods vs. Idempotent Methods.",
      a: `**Simple Answer**

* **Safe Methods**: Read-only methods that **DO NOT modify any data on the server** (\`GET\`, \`HEAD\`, \`OPTIONS\`). Calling them 1,000 times will never change the database state.
* **Idempotent Methods**: Methods where **making the exact same request 1 time or 100 times produces the EXACT SAME end result on the server**.

**The Cheat Sheet Matrix**

| Method | Safe? | Idempotent? | Why? |
|---|:---:|:---:|---|
| **GET** | ✓ Yes | ✓ Yes | Only reads data; state never changes. |
| **PUT** | ✗ No | ✓ Yes | Replaces the entire resource. Setting \`name = "Bob"\` 5 times leaves name as "Bob". |
| **DELETE** | ✗ No | ✓ Yes | Deleting ID 12 leaves it deleted whether you run it once or 10 times. |
| **POST** | ✗ No | ✗ **No** | Submits new data. Running \`POST /orders\` 5 times creates **5 separate orders**! |
| **PATCH** | ✗ No | ✗ No (usually) | Depends: \`incrementCountBy1\` is not idempotent! |

**Interview Tip**

Emphasize why idempotency matters for network retries: if a mobile app loses connection during a \`PUT\`, it can safely retry automatically. If it retries a \`POST\`, it might charge the customer's credit card twice!

**Easy Trick to Remember**

Safe = Look with your eyes, don't touch. Idempotent = An elevator button (pressing it 10 times doesn't make the elevator arrive 10 times).`
    },
    {
      id: 4,
      q: "What is the concrete difference between PUT and POST requests?",
      a: `**Simple Answer**

* **POST**: Used to **CREATE a new resource**. The server decides the new resource's URI/ID. It is **NOT idempotent**.
* **PUT**: Used to **REPLACE or UPSERT a resource at a KNOWN URI**. The client supplies the full updated object. It is **IDEMPOTENT**.

**Comparison Example**

* \`POST /articles\`
  - Body: \`{ title: "Hello World" }\`
  - Server generates ID 101 and creates \`/articles/101\`.
  - Sending it again creates \`/articles/102\`!
* \`PUT /articles/101\`
  - Body: \`{ title: "Hello Updated World", body: "..." }\`
  - Replaces the exact article at \`/articles/101\`.
  - Sending it 10 times produces the exact same end state.

**Easy Trick to Remember**

POST = Dropping a letter in the mail (mailman stamps a new serial number). PUT = Putting a specific book onto shelf slot #101.`
    },
    {
      id: 5,
      q: "What is the difference between PUT and PATCH requests?",
      a: `**Simple Answer**

* **PUT**: A **complete replacement** of the resource. You must send all fields. Any omitted fields will be overwritten with \`null\` or defaults!
* **PATCH**: A **partial update**. You only send the specific fields you want to modify; all other fields remain untouched.

**Visual Code Example: Updating User { name: "Alice", age: 30, city: "Paris" }**

\`\`\`javascript
// PUT /users/1 - Sends full object replacement
// (If you omit 'city', city becomes null!)
{ "name": "Alice", "age": 31, "city": "Paris" }

// PATCH /users/1 - Sends ONLY the changed field!
// ('city' and 'name' are safely preserved automatically)
{ "age": 31 }
\`\`\`

**Why prefer PATCH?**

Saves mobile bandwidth and prevents accidental data wiping when clients only want to update a single toggle or status column.

**Easy Trick to Remember**

PUT = Replacing the entire sofa. PATCH = Sewing a small patch onto a ripped cushion.`
    },
    {
      id: 6,
      q: "Break down the five standard HTTP Status Code Categories.",
      a: `**Simple Answer**

HTTP status codes are 3-digit numbers returned by the server indicating the result of the request:

* **1xx (Informational)**: Request received, continuing process (e.g., \`101 Switching Protocols\` for WebSockets).
* **2xx (Success)**: Everything worked smoothly!
  - \`200 OK\`: Standard success.
  - \`201 Created\`: Resource successfully created (common after POST).
  - \`204 No Content\`: Success, but response body is intentionally empty (common after DELETE).
* **3xx (Redirection)**: Further action needed to complete request.
  - \`301 Moved Permanently\`: Permanent URL redirect (crawlers update bookmarks).
  - \`304 Not Modified\`: Client cache is fresh; no download needed.
* **4xx (Client Error)**: The caller made a mistake!
  - \`400 Bad Request\`: Malformed syntax or invalid body.
  - \`401 Unauthorized\`: Missing or invalid authentication token.
  - \`403 Forbidden\`: Authenticated, but lacking permission/role.
  - \`404 Not Found\`: Resource does not exist.
  - \`429 Too Many Requests\`: Rate limit exceeded!
* **5xx (Server Error)**: The server crashed or failed!
  - \`500 Internal Server Error\`: Uncaught exception or bug in backend code.
  - \`502 Bad Gateway\`: Reverse proxy couldn't talk to backend server.
  - \`503 Service Unavailable\`: Server is overloaded or down for maintenance.
  - \`504 Gateway Timeout\`: Backend took too long to reply to reverse proxy.

**Easy Trick to Remember**

1xx: Hold on. 2xx: Here you go. 3xx: Go over there. 4xx: You messed up. 5xx: I messed up.`
    },
    {
      id: 7,
      q: "What is the role of HTTP Headers, and what are common examples?",
      a: `**Simple Answer**

HTTP Headers are **key-value metadata pairs sent alongside requests and responses** that convey technical context about the payload, authentication, caching, and server identity.

**Common Request Headers**

* \`Authorization: Bearer <jwt-token>\` — Identity credentials
* \`Content-Type: application/json\` — Tells server what format the request body is in
* \`Accept: application/json\` — Tells server what format the client wants back
* \`User-Agent: Mozilla/5.0...\` — Client device / browser info

**Common Response Headers**

* \`Content-Type: application/json\`
* \`Cache-Control: max-age=3600, public\` — Caching instructions
* \`Set-Cookie: sessionId=xyz; HttpOnly; Secure\` — Stores cookie in browser
* \`Access-Control-Allow-Origin: *\` — CORS policy permission

**Easy Trick to Remember**

Headers = The shipping label stamped on an Amazon parcel. The package contents (body) are the shoes; the label (headers) tells where to deliver and how to handle it.`
    },
    {
      id: 8,
      q: "Why are REST APIs designed to be Stateless, and what are the trade-offs?",
      a: `**Simple Answer**

Statelessness means **the backend server stores NO client session state in its memory between requests**. Every single request must carry all the credentials and context needed to be understood and authorized.

**Why is this brilliant for horizontal scaling?**

If servers are stateless, you can place 50 backend servers behind a Load Balancer. Request #1 can hit Server 1, and Request #2 can hit Server 49 with zero issues, because neither server needs to "remember" who you are! Any server can handle any request.

**Trade-offs**

* **Trade-off (Con)**: Slightly larger request payloads because the client must send an authentication token (JWT) with every single request.

**Easy Trick to Remember**

Stateful = Ordering coffee from a friend who remembers your usual order. Stateless = Ordering at a fast food drive-thru where you must state your full order every time.`
    },
    {
      id: 9,
      q: "How does Token-Based Authentication work using JSON Web Tokens (JWT)?",
      a: `**Simple Answer**

A JSON Web Token (JWT) is a **compact, URL-safe, digitally signed string** used to securely transmit claims (like user ID and role) between client and server without storing sessions in a database.

**The Three Parts of a JWT: \`Header.Payload.Signature\`**

1. **Header**: Algorithm used (e.g., \`{ "alg": "HS256", "typ": "JWT" }\`).
2. **Payload**: The data claims (e.g., \`{ "userId": "123", "role": "admin", "exp": 1735689600 }\`). Base64 encoded (NOT encrypted!).
3. **Signature**: \`HMACSHA256(base64(Header) + "." + base64(Payload), SECRET_KEY)\`.

**The Authentication Flow**

1. User submits email/password to \`/login\`.
2. Server validates credentials, generates a signed JWT using its private secret key, and returns the token.
3. Client stores token (preferably in an \`HttpOnly, Secure\` cookie).
4. For all future requests, client sends header: \`Authorization: Bearer <token>\`.
5. Server validates the cryptographic signature using its secret key. If signature matches, it trusts the payload with **zero database lookups**!

**Easy Trick to Remember**

JWT = An amusement park wristband stamped with a tamper-proof holographic seal. The ride operator checks the seal without calling the front office.`
    },
    {
      id: 10,
      q: "What are the security risks of JWTs, and how do you mitigate them?",
      a: `**Simple Answer**

While JWTs are convenient, their stateless nature introduces serious security vulnerabilities if not implemented carefully:

**The Top Security Risks & Fixes**

1. **Cannot Revoke / Invalidate Tokens**: Once issued, a JWT is valid until it expires! If a user is fired or their token is stolen, they retain access.
   - *Fix*: Use **short-lived Access Tokens (5-15 mins)** + **long-lived Refresh Tokens (stored in DB/Redis)** that can be revoked.
2. **XSS Stealing Tokens**: Storing JWTs in browser \`localStorage\` allows any injected malicious script to steal them.
   - *Fix*: Store tokens in **\`HttpOnly, Secure, SameSite=Strict\` cookies**, making them invisible to JavaScript!
3. **Payload is NOT Encrypted**: Anyone can decode the Base64 payload!
   - *Fix*: Never put sensitive secrets (passwords, social security numbers) inside the JWT payload.

**Easy Trick to Remember**

JWTs cannot be recalled once mailed. Keep their lifespan tiny, and lock them in HttpOnly cookie vaults.`
    },
    {
      id: 11,
      q: "What is the difference between Authentication and Authorization?",
      a: `**Simple Answer**

* **Authentication (AuthN)**: Verifying **WHO you are** (identity verification).
* **Authorization (AuthZ)**: Verifying **WHAT you are allowed to do** (permissions and access control).

**Real-Life Analogy**

* **Authentication**: Showing your passport to the airport border agent. They confirm you are indeed John Smith.
* **Authorization**: The flight attendant checking your boarding pass to see whether you are allowed to enter the First Class cabin or must sit in Economy.

**In Code**

* Authentication: Submitting username/password -> returns 401 Unauthorized if invalid.
* Authorization: Checking \`user.role === 'ADMIN'\` before deleting a user -> returns 403 Forbidden if not permitted.

**Easy Trick to Remember**

Auth**N** = **N**ame (Who are you?). Auth**Z** = **Z**one (Which zones can you enter?).`
    },
    {
      id: 12,
      q: "What is Cross-Origin Resource Sharing (CORS), and why does it exist?",
      a: `**Simple Answer**

CORS is a **browser security mechanism** that prevents malicious scripts on one website from making unauthorized background AJAX requests to a completely different domain/origin.

**Why does it exist?**

Without the **Same-Origin Policy (SOP)**, if you were logged into \`bank.com\` in Tab 1, and visited \`evil-hacker.com\` in Tab 2, a script on the evil site could silently run \`fetch("https://bank.com/transfer", { credentials: "include" })\` and drain your money!

**What is an "Origin"?**

A combination of **Protocol + Domain + Port**:
* \`https://myfrontend.com:443\`
* \`https://api.mybackend.com:443\` (Different origin due to subdomain!)

**How CORS Solves It**

The browser asks the backend server: *"Is myfrontend.com allowed to read your data?"*
If the server responds with header:
\`Access-Control-Allow-Origin: https://myfrontend.com\`
the browser allows the response through!

**Crucial Truth**

CORS is enforced **by the BROWSER, not by the server**! Tools like Postman or Curl do not enforce CORS because they are not web browsers.

**Easy Trick to Remember**

CORS = A security guard at the browser gate checking the guest list before handing foreign letters to you.`
    },
    {
      id: 13,
      q: "What is an HTTP Preflight Request?",
      a: `**Simple Answer**

A Preflight Request is an automatic **\`OPTIONS\` request sent by the browser BEFORE the actual request is sent**, asking the backend server for permission to proceed.

**When is Preflight triggered?**

Whenever a cross-origin request is NOT a "Simple Request". It triggers if you:
* Use HTTP methods other than GET, POST, or HEAD (e.g., \`PUT\`, \`DELETE\`, \`PATCH\`)
* Send custom headers (e.g., \`Authorization: Bearer ...\`)
* Send \`Content-Type: application/json\`

**The Preflight Exchange**

1. Browser sends: \`OPTIONS /api/users\` with header \`Access-Control-Request-Method: DELETE\`.
2. Server responds with 204 No Content: \`Access-Control-Allow-Methods: GET, POST, DELETE\`.
3. Browser sees \`DELETE\` is approved and fires the real \`DELETE /api/users\` request!

**Easy Trick to Remember**

Preflight = Calling a restaurant ahead of time to ask: "Do you accept American Express?" before driving over.`
    },
    {
      id: 14,
      q: "What is an API Gateway, and what architectural role does it play?",
      a: `**Simple Answer**

An API Gateway is a centralized **single entry-point server that sits between external client applications and internal backend microservices**.

**Key Architectural Responsibilities**

1. **Routing**: Directs \`/orders\` to Orders Microservice, and \`/users\` to Users Microservice.
2. **Authentication & Authorization**: Validates JWT tokens once at the perimeter, stripping token checks from 20 downstream microservices.
3. **Rate Limiting**: Throttles abuse and DDoS attempts before traffic reaches internal servers.
4. **SSL Termination**: Decrypts HTTPS at the gateway; talks unencrypted HTTP inside the private VPC network.
5. **Request Aggregation**: Combines responses from 3 separate microservices into one single JSON payload for mobile clients.

**Common Technologies**

Kong, AWS API Gateway, Nginx, Envoy.

**Easy Trick to Remember**

API Gateway = The security front desk and receptionist of an office skyscraper.`
    },
    {
      id: 15,
      q: "Explain Offset Pagination vs. Cursor Pagination.",
      a: `**Simple Answer**

Both techniques divide large datasets into manageable pages:

* **Offset Pagination (\`LIMIT 10 OFFSET 50\`)**: Jumps to a specific page number. Simple to implement, but suffers from performance lag on deep pages and **phantom/skipped rows** when items are inserted while scrolling!
* **Cursor Pagination (\`WHERE id > last_seen_id LIMIT 10\`)**: Uses a unique, indexed pointer (cursor) from the last seen item. Blazingly fast (**O(1) index lookup**) and never skips or duplicates rows during infinite scrolling!

**Comparison**

| Feature | Offset Pagination | Cursor Pagination |
|---|---|---|
| Query Example | \`LIMIT 20 OFFSET 100000\` | \`WHERE created_at < cursor LIMIT 20\` |
| Speed on Deep Pages | **Very slow** (scans 100,000 rows first!) | **Instant O(1)** |
| Jump to Page 5? | ✓ Yes | ✗ No (sequential only) |
| Best For | Admin dashboards with page numbers | Social media feeds (Instagram, Twitter infinite scroll) |

**Easy Trick to Remember**

Offset = Counting 100 stairs from the bottom every time. Cursor = Placing a physical bookmark where you left off.`
    },
    {
      id: 16,
      q: "What is Rate Limiting, and why is it essential for API survival?",
      a: `**Simple Answer**

Rate Limiting is the practice of **capping the number of API requests a user or IP address can make within a specified time window** (e.g., max 100 requests per minute). When exceeded, the server returns HTTP status **429 Too Many Requests**.

**Why is it essential?**

1. **Prevents Server Crashes**: Stops a buggy client loop or DDoS attack from knocking your database offline.
2. **Stops Brute-Force Attacks**: Prevents hackers from guessing 10,000 passwords per second on \`/login\`.
3. **Monetization & Fairness**: Enforces tier limits (Free tier = 1,000 calls/day; Enterprise = unlimited).

**Standard Response Headers**

* \`X-RateLimit-Limit: 100\`
* \`X-RateLimit-Remaining: 4\`
* \`X-RateLimit-Reset: 1735689600\`

**Easy Trick to Remember**

Rate Limiting = A nightclub bouncer letting only 5 people through the door per minute so the dancefloor doesn't stampede.`
    },
    {
      id: 17,
      q: "Explain Token Bucket vs. Leaky Bucket Rate Limiting Algorithms.",
      a: `**Simple Answer**

Both are standard algorithms used to throttle network traffic:

* **Token Bucket**: A bucket is continuously refilled with tokens at a constant rate. Every request consumes 1 token. If tokens exist, requests pass immediately. **Allows bursts of traffic** up to the bucket's max capacity.
* **Leaky Bucket**: Requests pour into a bucket like water, and leak out at a **strict, constant, steady rate**. Excess water overflows and is dropped. **Completely smooths out bursts** into a flat, predictable flow.

**Comparison**

| Feature | Token Bucket | Leaky Bucket |
|---|---|---|
| Traffic Bursts | ✓ Allowed (spiky traffic permitted) | ✗ Disallowed (strictly flattened) |
| Output Rate | Variable | Strictly constant |
| Real-World Use | AWS, Stripe, GitHub APIs | Traffic shaping in telecom switches |

**Easy Trick to Remember**

Token Bucket = An arcade token dispenser (you can spend 10 tokens at once). Leaky Bucket = A funnel (water drips out one drop at a time no matter how fast you pour).`
    },
    {
      id: 18,
      q: "What is the difference between a forward Proxy and a Reverse Proxy?",
      a: `**Simple Answer**

* **Forward Proxy**: Sits in front of **CLIENTS** to hide client identities, bypass corporate firewalls, and cache outbound web requests.
* **Reverse Proxy**: Sits in front of **BACKEND SERVERS** to hide server infrastructure, balance traffic loads, terminate SSL, and cache server responses.

**Visual Guide**

\`\`\`text
[ Client ] ──> [ Forward Proxy ] ──> [ Public Internet ]
[ Public Internet ] ──> [ Reverse Proxy (Nginx) ] ──> [ Internal Server Cluster ]
\`\`\`

**Easy Trick to Remember**

Forward proxy shields the student from the internet; Reverse proxy shields the database from the public.`
    },
    {
      id: 19,
      q: "How does API Caching work, and what headers control it?",
      a: `**Simple Answer**

API Caching stores a copy of expensive server responses in memory (browser cache, CDN, or Redis) so subsequent identical requests are served in **2 milliseconds without re-querying the database**.

**Key Controlling Headers**

* **\`Cache-Control: max-age=3600, public\`**:
  - \`max-age\`: Seconds the response stays fresh.
  - \`public\`: Can be cached by CDNs and proxies.
  - \`private\`: Can ONLY be cached by the user's browser.
  - \`no-cache\`: Must revalidate with server before using cached copy.
  - \`no-store\`: Never cache under any circumstances (for credit cards/passwords!).
* **\`ETag\` (Entity Tag)**: A cryptographic hash of the content.
  - Browser sends: \`If-None-Match: "hash123"\`.
  - If content didn't change, server replies with **\`304 Not Modified\`** and zero body bytes!

**Easy Trick to Remember**

Caching = Keeping a photocopy on your desk so you don't have to walk to the archives every 5 minutes.`
    },
    {
      id: 20,
      q: "What is a Distributed Cache, and when do you use it?",
      a: `**Simple Answer**

A Distributed Cache (like **Redis** or **Memcached**) is an **in-memory data store shared across multiple backend application servers** in a cluster.

**Why Local In-Memory Cache Fails at Scale**

If Server 1 caches user data in its local RAM (\`Map\`), and Server 2 handles the user's next request, Server 2 has a cache miss! Even worse, if Server 1 updates the data, Server 2 now holds stale, corrupted memory!

A Distributed Cache gives all 50 backend servers a **single, shared, sub-millisecond source of truth**.

**When to use it?**

* Session storage across microservices
* High-volume database query caching
* Global rate limiter counters
* Real-time leaderboards

**Easy Trick to Remember**

Local cache = Notes on your own personal notepad. Distributed cache = A giant shared digital whiteboard everyone reads from.`
    },
    {
      id: 21,
      q: "What is an Object-Relational Mapper (ORM), and what are its pros and cons?",
      a: `**Simple Answer**

An ORM (like **Prisma, TypeORM, Hibernate, Sequelize**) is a library that allows developers to **interact with database tables using object-oriented code** instead of writing raw SQL strings.

**Example**

\`\`\`javascript
// ORM Code (clean and typed):
const users = await prisma.user.findMany({ where: { active: true } });

// Raw SQL:
// SELECT * FROM users WHERE active = true;
\`\`\`

**Pros & Cons**

* **Pros**:
  - Eliminates SQL Injection via automatic parameterization.
  - TypeScript autocomplete on database schemas.
  - Automatic migrations and schema synchronization.
* **Cons**:
  - **The N+1 Query Problem**: Naive ORM loops can trigger 1,000 separate queries instead of one single JOIN!
  - Performance penalty on complex analytical queries.
  - Can hide poor database designs behind abstraction.

**Easy Trick to Remember**

ORM = An automatic transmission in a car. Effortless for everyday driving, but racing drivers shift gears manually with raw SQL when every millisecond counts.`
    },
    {
      id: 22,
      q: "What is Webhook, and how does it differ from standard API Polling?",
      a: `**Simple Answer**

* **API Polling**: The client repeatedly asks the server every 5 seconds: *"Is the payment done yet? Is it done now? How about now?"* 99% of requests return empty and waste CPU.
* **Webhook ("Reverse API")**: The client gives the server a callback URL. The server **calls the client's URL the exact instant an event happens**: *"Payment succeeded, here is the payload!"*

**Real-Life Analogy**

* **Polling**: Calling a pizza shop every 2 minutes: "Is my pizza baked yet?"
* **Webhook**: Giving the pizza shop your phone number and telling them: "Text me when it comes out of the oven."

**Key Use Cases**

Stripe payment confirmations, GitHub commit pushes, Shopify order fulfillment.

**Easy Trick to Remember**

Polling = Don't call us, we'll keep calling you. Webhook = Don't call us, we'll call you when ready.`
    },
    {
      id: 23,
      q: "Explain the architectural difference between REST and GraphQL.",
      a: `**Simple Answer**

* **REST**: Endpoint-driven. Multiple endpoints (\`/users\`, \`/posts\`, \`/comments\`). The server dictates the shape and size of the returned data.
* **GraphQL**: Query-driven. A single endpoint (\`/graphql\`). **The client writes a query specifying the EXACT fields it needs**, and the server returns nothing more and nothing less.

**The Problems GraphQL Solves**

1. **Over-fetching**: A REST endpoint returns 40 fields when a mobile app only needed the user's \`avatar_url\`.
2. **Under-fetching (Waterfall requests)**: Getting a user and their recent posts in REST requires 2 separate round-trip HTTP calls (\`/users/1\` then \`/users/1/posts\`). GraphQL fetches both in 1 single query!

**When REST is still superior**

* File uploads
* Native HTTP caching (browser/CDN cache works out-of-the-box with REST URLs; GraphQL POST queries cannot be cached easily at the edge)
* Simplicity for small services

**Easy Trick to Remember**

REST = Set-menu banquet (you get whatever dishes the chef serves). GraphQL = A buffet where you put exactly what you want on your plate.`
    },
    {
      id: 24,
      q: "Explain REST vs. gRPC communication patterns.",
      a: `**Simple Answer**

* **REST**: Uses human-readable **JSON over HTTP/1.1**. Excellent for public internet APIs and frontend-to-backend communication.
* **gRPC**: Uses high-performance **Protocol Buffers (Protobuf) binary serialization over HTTP/2**. Designed by Google for ultra-fast, low-latency microservice-to-microservice internal communication.

**Comparison Table**

| Feature | REST | gRPC |
|---|---|---|
| Data Format | Plain-text JSON | Compact Binary (Protocol Buffers) |
| Protocol | HTTP/1.1 or HTTP/2 | Strictly HTTP/2 (Multiplexed) |
| Speed | Standard | **5x to 10x faster** than REST |
| Streaming | Request-Response only | Bidirectional Client & Server streaming |
| Best For | Public web APIs, mobile apps | Internal microservices, IoT |

**Easy Trick to Remember**

REST = Sending letters written in plain English. gRPC = Sending tightly packed binary morse code directly through a high-speed fiber cable.`
    },
    {
      id: 25,
      q: "What is a Message Queue, and when should you use one?",
      a: `**Simple Answer**

A Message Queue (like **RabbitMQ, AWS SQS, BullMQ**) is an asynchronous communication buffer where producer services push messages into a queue, and consumer worker services process them in the background.

**When should you use one?**

1. **Offloading Heavy Background Work**:
   - Resizing 4K video uploads
   - Sending welcome emails / generating PDF invoices
   - Don't make the user wait 15 seconds for a web request to finish; queue the job and return \`202 Accepted\` immediately!
2. **Load Leveling (Traffic Smoothing)**:
   - On Black Friday, 10,000 orders arrive per second. The database can only write 500/sec.
   - The queue safely holds the 10,000 orders, and database workers process them steadily without crashing the server.

**Easy Trick to Remember**

Message Queue = A ticket carousel at a diner. Orders are clipped in line, and the kitchen cooks them at a manageable pace.`
    },
    {
      id: 26,
      q: "What is the difference between a Message Queue and a Pub/Sub Broker like Kafka?",
      a: `**Simple Answer**

* **Message Queue (RabbitMQ / SQS)**: **Point-to-Point**. A message is delivered to **EXACTLY ONE consumer**. Once processed, the message is deleted from the queue.
* **Pub/Sub Event Log (Apache Kafka)**: **Publish-Subscribe Distributed Log**. A publisher writes an event to a topic. **MULTIPLE independent consumer groups can read the same message**. Messages are stored permanently on disk for days/months!

**Real-Life Analogy**

* **Message Queue**: A package delivered to a customer's doorstep. One person takes it inside, and the package is gone.
* **Kafka**: A newspaper printing press. The newspaper is published once, but the Sports department, Finance department, and Archives can all read the exact same issue at their own pace.

**Easy Trick to Remember**

Queue = Handing off a task to one worker. Kafka = An immutable permanent journal that multiple teams can read simultaneously.`
    },
    {
      id: 27,
      q: "What is Database Migration, and why is it important in production environments?",
      a: `**Simple Answer**

A Database Migration is a **version-controlled script that applies incremental, reversible changes to a database schema** (creating tables, altering columns, adding indexes).

**Why is it important?**

1. **Team Synchronization**: If Developer Alice adds a column to local Postgres, Developer Bob's code will crash without a migration file to update his local database.
2. **Automated CI/CD**: Production databases are updated automatically during deployment pipelines without manual, error-prone SQL typing.
3. **Rollback Safety**: Migrations come in pairs: \`UP\` (apply change) and \`DOWN\` (revert change in case of emergency).

**Golden Rule of Production Migrations**

Never make breaking changes in a single step! (e.g., to rename a column: 1. Add new column, 2. Dual-write to both, 3. Backfill data, 4. Point app to new column, 5. Drop old column).

**Easy Trick to Remember**

Database migrations = Git version control for your database schema structure.`
    },
    {
      id: 28,
      q: "How do you securely handle sensitive data like user passwords on the backend?",
      a: `**Simple Answer**

**NEVER store plain-text passwords or use simple hashes like MD5 or SHA-256!** Always hash passwords using a **salted, computationally slow, adaptive key-derivation function** like **Bcrypt, Argon2, or PBKDF2**.

**Why SHA-256 Fails for Passwords**

Fast cryptographic hashes like SHA-256 compute billions of hashes per second on modern GPUs. Hackers can crack an 8-character password using precomputed **Rainbow Tables** in seconds.

**The Golden 3 Defense Rules**

1. **Use a Salt**: A random unique string generated per user and prepended to the password before hashing. Defeats Rainbow Tables!
2. **Use an Adaptive Cost Factor**: Algorithms like Bcrypt take intentional CPU time (~100 milliseconds per hash), making brute-force cracking mathematically impossible.
3. **Use Constant-Time Comparison**: Prevents **Timing Attacks** when verifying hashes.

**Easy Trick to Remember**

Salt the password, hash it slowly with Bcrypt, and never let plain text touch disk.`
    },
    {
      id: 29,
      q: "What are SQL Injection attacks, and how do you prevent them completely?",
      a: `**Simple Answer**

SQL Injection occurs when untrusted user input is directly concatenated into a SQL statement, allowing an attacker to **manipulate the query structure and execute arbitrary SQL commands** on your database.

**The Attack**

\`\`\`javascript
// VULNERABLE: Direct string interpolation
const sql = "SELECT * FROM users WHERE email = '" + req.body.email + "'";
// Attacker enters: ' OR '1'='1' --
// Query becomes: SELECT * FROM users WHERE email = '' OR '1'='1' --'
// Result: Bypasses password check and logs in as admin!
\`\`\`

**The 100% Defense: Parameterized Queries**

Never concatenate strings into queries. Always use **Prepared Statements (Parameterized Queries)**:
\`\`\`javascript
// SECURE: Database treats parameters strictly as literal data!
const sql = "SELECT * FROM users WHERE email = $1";
await db.query(sql, [req.body.email]);
\`\`\`

**Easy Trick to Remember**

Prepared statements = Putting user input inside a secure container so the database treats it as text, never as executable code instructions.`
    },
    {
      id: 30,
      q: "How do you diagnose and troubleshoot a service returning intermittent 500 errors in production?",
      a: `**Simple Answer**

Troubleshooting intermittent production 500 errors requires a methodical, top-down investigation through logs, metrics, and tracing:

**The 5-Step Senior Engineer Playbook**

1. **Check Centralized Logs (Datadog / CloudWatch / Sentry)**:
   - Filter logs by \`status_code == 500\`. Find the stack trace! What line of code threw the uncaught exception?
2. **Correlate with Error Rates & System Metrics**:
   - Did CPU hit 100%? Did memory spike (OOM crash)? Did database connection pool exhaust?
3. **Inspect Distributed Traces (APM)**:
   - Trace the failing request ID across microservices. Did a downstream dependency (like a third-party payment API) timeout after 30 seconds?
4. **Isolate Common Patterns**:
   - Is it happening for all users, or only users in a specific region or database shard?
   - Did a deployment happen right before errors started?
5. **Mitigate Immediately**:
   - If caused by recent deployment -> **Roll back immediately**!
   - If caused by traffic spike -> Scale out horizontal replicas or enable circuit breakers.

**Easy Trick to Remember**

1. Check the stack trace. 2. Check the hardware metrics. 3. Check downstream dependencies.`
    }
  ]
};
