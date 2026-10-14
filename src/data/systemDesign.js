export const systemDesignData = {
  title: "System Design",
  description:
    "Master horizontal scaling, load balancing, consistent hashing, caching strategies, CAP theorem, message queues, Saga distributed transactions, rate limiting, and Raft consensus.",
  icon: "building",
  questions: [
    {
      id: 1,
      q: "What is the difference between Vertical and Horizontal Scaling?",
      a: `**Simple Answer**

* **Vertical Scaling (Scale-Up)**: Making your existing server **bigger and stronger** by upgrading CPU cores, RAM, and faster NVMe SSDs.
* **Horizontal Scaling (Scale-Out)**: Adding **more servers** to share the load across a distributed cluster behind a load balancer.

**Comparison Table**

| Metric | Vertical Scaling (Scale-Up) | Horizontal Scaling (Scale-Out) |
|---|---|---|
| Hardware Limit | Hard ceiling (finite top-tier hardware) | **Virtually limitless** (add 1,000 cheap servers) |
| Downtime | Requires downtime to swap RAM/CPU | **Zero downtime** (rolling instance updates) |
| Cost Growth | Exponential at top tier ($$$$) | Linear using commodity cloud instances |
| Single Point of Failure | High (if the one monster box dies, app dies) | Resilient (if 1 server dies, 99 keep running) |
| Complexity | Simple (zero distributed system complexity) | Higher (requires load balancers, caching, statelessness) |

**Real-Life Analogy**

* Vertical = Hiring a bodybuilder who can lift 500 lbs. If they get sick, nobody works.
* Horizontal = Hiring a team of 10 workers who can each lift 50 lbs. If one calls in sick, the team keeps working.

**Easy Trick to Remember**

Vertical = Taller skyscraper. Horizontal = Building more suburban houses in a neighborhood.`
    },
    {
      id: 2,
      q: "What is a Load Balancer, and how do Round Robin and Least Connections routing algorithms work?",
      a: `**Simple Answer**

A Load Balancer is a reverse proxy that sits in front of a server farm and **distributes incoming network traffic evenly across healthy backend servers**, preventing any single server from becoming overwhelmed.

**The Two Classic Routing Algorithms**

1. **Round Robin**:
   - Loops through servers in strict sequential order: Request 1 -> Server A, Request 2 -> Server B, Request 3 -> Server C, Request 4 -> Server A.
   - *Best for*: Requests that take roughly equal processing time and servers with identical hardware specs.
2. **Least Connections**:
   - Directs the new request to whichever server currently has the **fewest active open connections**.
   - *Best for*: Long-lived transactions with unpredictable durations (like video streaming, WebSockets, or heavy SQL reporting).

**Layer 4 vs. Layer 7 Load Balancing**

* **Layer 4 (Transport)**: Routes purely by IP and Port (blazingly fast, protocol agnostic).
* **Layer 7 (Application)**: Inspects HTTP headers, cookies, and URL paths (e.g., routing \`/video\` to video servers and \`/api\` to backend API servers).

**Easy Trick to Remember**

Load Balancer = A traffic cop at a roundabout directing cars into open lanes.`
    },
    {
      id: 3,
      q: "What is Consistent Hashing, and what core problem does it solve in distributed caching?",
      a: `**Simple Answer**

Consistent Hashing is a distributed hashing technique where **adding or removing a cache node only requires remapping a tiny fraction (\`k/n\`) of keys**, rather than reshuffling 100% of the entire cache!

**The Catastrophe of Naive Modulo Hashing (\`hash(key) % N\`)**

Suppose you have **4 cache servers** and 1,000,000 keys.
* If Server 4 crashes, \`N\` drops from 4 to 3.
* The modulo changes for **nearly 100% of all keys**!
* Every single cached key in the entire company lands on the wrong server, causing a **Massive Cache Stampede** that immediately crashes the database!

**How Consistent Hashing Works (The Hash Ring)**

1. Imagine a circular ring mapping hash values from 0 to \`2^32 - 1\`.
2. Both cache servers and data keys are hashed onto this circular ring.
3. To find where a key lives, you walk clockwise around the ring until you hit the first server.
4. If a server is removed, **only the keys that were assigned to that specific server are reassigned to the next clockwise neighbor**! The other 75% of keys remain completely unaffected!

**Virtual Nodes (Vnodes)**

To prevent uneven clusters of keys ("hotspots"), each physical server is mapped to hundreds of virtual points scattered evenly across the ring.

**Easy Trick to Remember**

Consistent Hashing = Chairs arranged in a circle. If one person stands up, only their closest neighbor has to scoot over.`
    },
    {
      id: 4,
      q: "Explain Content Delivery Networks (CDNs) and the difference between Push and Pull CDNs.",
      a: `**Simple Answer**

A Content Delivery Network (CDN) is a **globally distributed network of edge proxy servers** (like Cloudflare or CloudFront) that cache and deliver static assets (images, CSS, JS, videos) from the data center physically closest to the user.

**Push CDN vs. Pull CDN**

* **Pull CDN (Origin-Pull - 95% of use cases)**:
  - The CDN is passive initially.
  - When User in Tokyo requests \`hero.png\`, Tokyo edge checks its cache. Cache miss!
  - Edge pulls \`hero.png\` from your origin server in US-East, caches it locally, and serves the user.
  - Future Tokyo users get the image in **5 milliseconds** straight from Tokyo!
* **Push CDN**:
  - Your build pipeline actively uploads ("pushes") all assets directly to the CDN edge storage whenever a new release deploys.
  - *Best for*: Giant software releases (game patches, iOS updates) that must be globally pre-warmed before millions of users request them simultaneously.

**Easy Trick to Remember**

Pull CDN = The local corner store orders milk only when a customer asks for it. Push CDN = Stocking the shelves with seasonal toys before Christmas morning.`
    },
    {
      id: 5,
      q: "What is Database Sharding, and how do you pick a Shard Key?",
      a: `**Simple Answer**

Database Sharding is **horizontally splitting a single massive database table across multiple independent physical database instances (shards)**.

**How to Pick a Great Shard Key**

Choosing the wrong Shard Key can permanently destroy your application's scalability! A great shard key must satisfy 3 rules:

1. **High Cardinality**: The key must have millions of distinct values (e.g., \`user_id\` or \`UUID\`).
   - ✗ Bad: \`country\` (only 200 values, leading to massive lopsided shards).
2. **Uniform Distribution**: Keys must distribute writes evenly to prevent **Hotspots**.
   - ✗ Bad: Auto-incrementing timestamp ID (\`created_at\`). 100% of current writes hit the newest shard, while older shards sit idle!
3. **Query Affinity**: Choose a key that matches your most frequent queries to enable **Targeted Queries** and avoid slow **Scatter-Gather** broadcasts across all shards.

**Easy Trick to Remember**

Shard Key = The sorting hat. If it puts 90% of students into Gryffindor, the dormitory overflows and the system breaks.`
    },
    {
      id: 6,
      q: "Explain the CAP Theorem and its real-world engineering implications.",
      a: `**Simple Answer**

The CAP Theorem states that in any distributed data system across a network, you can guarantee **at most TWO out of three properties simultaneously**:
* **C - Consistency**: Every read receives the most recent write or an error.
* **A - Availability**: Every non-failing node returns a successful response (no timeouts).
* **P - Partition Tolerance**: The system continues to operate despite arbitrary network dropped packets or cuts between nodes.

**The Real-World Reality**

In physical distributed systems, network partitions (cables cut, routers failing) are an unavoidable reality of physics. **Partition Tolerance (P) is mandatory!**

Therefore, when a network cable is cut between Node A and Node B, you must choose:
* **CP (Consistency over Availability)**: Refuse to serve writes until network heals. Safe from split-brain data, but users see errors (e.g., banking systems, Zookeeper, HBase).
* **AP (Availability over Consistency)**: Keep accepting writes and reads on both sides. Users never see errors, but data temporarily diverges until synced later (e.g., social feeds, Cassandra, DynamoDB, CouchDB).

**Easy Trick to Remember**

When the internet wire cuts, pick: **Correct data with errors (CP) OR Available data with stale answers (AP). You cannot have both.**`
    },
    {
      id: 7,
      q: "What is the difference between Strong Consistency and Eventual Consistency?",
      a: `**Simple Answer**

* **Strong Consistency**: The moment a write succeeds, **EVERY subsequent read across ALL nodes in the world will instantly return the updated value**. It is impossible to see old stale data. (Trade-off: slower writes, lower availability).
* **Eventual Consistency**: After a write, replicas update asynchronously in the background. If no new updates happen, **all replicas will EVENTUALLY converge and match**, but a user reading 50ms later might temporarily see the old value. (Trade-off: blazingly fast, high availability).

**Real-Life Analogy**

* **Strong Consistency**: A live auction. If someone bids $500, every bidder's screen in the room must update to $500 before the auctioneer accepts another bid.
* **Eventual Consistency**: A YouTube view counter. If a video gets 1,000 views in 1 second, it doesn't matter if your friend sees 1,020 views while you see 1,015. After a few minutes, both counters catch up.

**Easy Trick to Remember**

Strong = Live financial balance. Eventual = Twitter like count.`
    },
    {
      id: 8,
      q: "What is a Cache, and what are Write-Through, Write-Around, and Write-Back policies?",
      a: `**Simple Answer**

A Cache is a high-speed, temporary in-memory data store (like Redis) placed in front of slow disk databases to serve reads in milliseconds.

**The 3 Write Strategies**

1. **Write-Through**:
   - Data is written to the **Cache AND Database simultaneously**.
   - *Advantage*: Cache is always 100% fresh, zero stale reads!
   - *Downside*: Higher write latency (waits for both to complete).
2. **Write-Around**:
   - Data is written **directly to the Database, skipping the Cache entirely**.
   - The cache is only populated on a subsequent read ("Cache-Aside / Lazy Loading").
   - *Advantage*: Prevents polluting cache with data that is written once and never read again.
3. **Write-Back (Write-Behind)**:
   - Data is written **instantly to the Cache alone**, and acknowledged to the user immediately.
   - The cache writes changes to the database in background asynchronous batches.
   - *Advantage*: Blazingly fast write performance!
   - *Risk*: Data loss if the cache server crashes before flushing to the database!

**Easy Trick to Remember**

Write-Through = Write to both immediately. Write-Around = Write to database only; cache on demand. Write-Back = Write to cache now; save to database later.`
    },
    {
      id: 9,
      q: "Explain Cache Eviction policies: LRU, LFU, and FIFO.",
      a: `**Simple Answer**

Because RAM is finite and expensive, when the cache is 100% full, an eviction policy decides **which old key gets deleted to make room for new data**:

* **LRU (Least Recently Used - Most Popular)**:
  - Evicts the item that **has not been accessed for the longest period of time**.
  - Implemented using a **Doubly Linked List + Hash Map** for O(1) reads, writes, and evictions!
* **LFU (Least Frequently Used)**:
  - Tracks a counter of how many times each item is accessed. Evicts the item with the **lowest total access count**.
  - *Risk*: A key that went viral last week retains a high count forever, hogging space even though nobody touches it today!
* **FIFO (First-In, First-Out)**:
  - Evicts the oldest item based strictly on arrival time, regardless of how popular it is.

**Easy Trick to Remember**

LRU = Clearing clothes you haven't worn in 6 months. LFU = Clearing the book with the fewest checkouts. FIFO = Clearing the first box that arrived at the warehouse.`
    },
    {
      id: 10,
      q: "What are Cache Penetration, Cache Avalanche, and Cache Breakdown, and how do you prevent them?",
      a: `**Simple Answer**

These are the three nightmare scenarios that can crash production databases:

1. **Cache Penetration**:
   - Attackers query keys that **DO NOT EXIST in either cache or database** (e.g., \`id=-99999\`).
   - Every request bypasses the cache and hammers the database!
   - *Prevention*: **Bloom Filters** (instantly checks if key definitely does not exist) or **caching NULL values** with a short 60s TTL.
2. **Cache Avalanche**:
   - Thousands of cached keys **expire at the EXACT SAME SECOND** (e.g., all set with \`TTL=3600\`).
   - All requests instantly penetrate the database simultaneously, crushing it!
   - *Prevention*: Add **random jitter to TTLs** (\`TTL = 3600 + random(0, 300)\`).
3. **Cache Breakdown (Hotspot Invalidation)**:
   - ONE single viral celebrity key (e.g., "Taylor Swift concert tickets") expires, and 500,000 concurrent requests rush to recompute it from the database at once!
   - *Prevention*: Use a **Mutex Lock (Singleflight)**: only 1 thread is allowed to query the DB and update the cache; all other 499,999 threads wait.

**Easy Trick to Remember**

Penetration = Attacking fake keys. Avalanche = All keys dying at the exact same minute. Breakdown = One viral superstar key dying.`
    },
    {
      id: 11,
      q: "What is an Asynchronous Message Queue, and what problem does it solve?",
      a: `**Simple Answer**

An Asynchronous Message Queue (like RabbitMQ or AWS SQS) is a **temporary holding buffer that allows decoupled services to pass tasks to each other without waiting for them to finish**.

**The Problems it Solves**

1. **Decoupling**: Service A doesn't need to know where Service B lives or if Service B is currently online.
2. **User Experience**: When a user registers, don't make them wait 4 seconds while you generate a PDF and talk to SendGrid email servers. Queue the job, return \`200 Success\` in 50ms, and let background workers handle the email!
3. **Traffic Smoothing (Load Leveling)**: On flash sales, 50,000 orders/second arrive. The database can only process 1,000/sec. The queue safely holds the orders so workers can drain them steadily without crashing.

**Easy Trick to Remember**

Message Queue = A ticket carousel in a busy restaurant kitchen.`
    },
    {
      id: 12,
      q: "Compare horizontal database scaling strategies: Leader-Follower Replication vs. Multi-Leader Replication.",
      a: `**Simple Answer**

* **Leader-Follower (Master-Slave)**:
  - **ONE designated Leader node** handles ALL writes. Multiple follower nodes replicate data asynchronously to handle READS.
  - *Advantage*: Simple, zero write conflicts!
  - *Bottleneck*: All writes are still bottle-necked by that single leader machine.
* **Multi-Leader (Active-Active)**:
  - **Multiple Leader nodes** in different data centers can accept both READS and WRITES simultaneously.
  - *Advantage*: High write throughput and near-zero latency for international users (write to closest regional data center!).
  - *Nightmare*: **Write Conflicts!** User updates their address in Tokyo at the exact same second their spouse updates it in London. Resolving conflicts requires complex CRDTs or Last-Write-Wins rules.

**Easy Trick to Remember**

Leader-Follower = One author writes the book, many bookstores sell copies. Multi-Leader = Two co-authors editing the same Google Doc simultaneously while disconnected from Wi-Fi.`
    },
    {
      id: 13,
      q: "What is Microservices Architecture vs. Monolithic Architecture?",
      a: `**Simple Answer**

* **Monolithic Architecture**: The entire application (Auth, Payments, Inventory, Search) is packaged and deployed as **one single codebase and one executable process**.
* **Microservices Architecture**: The application is split into **small, independent, independently deployable services** that communicate over the network (via HTTP/REST, gRPC, or Message Queues).

**Comparison Table**

| Feature | Monolith | Microservices |
|---|---|---|
| Deployment | Simple single deploy | Complex CI/CD, Docker, Kubernetes orchestration |
| Team Scaling | Hard (merge conflicts across 100 engineers) | Independent teams own independent services |
| Tech Stack | Single programming language/framework | Polyglot (Service A in Go, Service B in Python) |
| Failure Isolation | A crash in one feature can crash the whole app | Isolated (Payments can crash without killing Search) |
| Latency | Fast in-memory function calls | Network overhead between microservices |

**Senior Advice**

Start with a well-structured Monolith! Only break out into Microservices when organizational team scaling demands it.

**Easy Trick to Remember**

Monolith = A Swiss Army knife. Microservices = A toolbox with individual specialized tools.`
    },
    {
      id: 14,
      q: "How do you manage distributed transactions using the Saga Pattern?",
      a: `**Simple Answer**

In a microservices architecture, tables live in separate databases across the network, making traditional ACID database transactions impossible. The **Saga Pattern** manages distributed transactions as a **sequence of local transactions where each step publishes an event, and failures trigger Compensating Transactions (rollbacks)**.

**The Travel Booking Saga: [ Hotel -> Flight -> Car Rental ]**

1. Step 1: Hotel service charges card and books room (Success).
2. Step 2: Flight service books seat (Success).
3. Step 3: Car Rental service finds zero cars available (FAIL!).
4. **Compensating Actions Triggered in Reverse**:
   - Flight service cancels seat reservation and refunds fee.
   - Hotel service cancels room booking and refunds fee.
   - System returns to a clean, consistent state!

**The Two Orchestration Styles**

* **Choreography**: Services listen to events and decide what to do next without a central coordinator (event-driven).
* **Orchestration**: A central Saga Orchestrator server directs services: "Book hotel -> now book flight -> now book car."

**Easy Trick to Remember**

Saga = A relay race where if the 3rd runner trips, runners 2 and 1 run backwards to untangle the track.`
    },
    {
      id: 15,
      q: "What is a Reverse Proxy, and how does it differ from a Forward Proxy?",
      a: `**Simple Answer**

* **Forward Proxy**: Represents and protects **CLIENTS**. Intercepts outbound user requests to hide client IPs, bypass school firewalls, and cache outbound traffic.
* **Reverse Proxy (Nginx, HAProxy)**: Represents and protects **BACKEND SERVERS**. Intercepts incoming public traffic to load balance, terminate SSL certificates, and protect servers from direct exposure.

**Easy Trick to Remember**

Forward proxy hides the student from the internet; Reverse proxy hides the database from the public.`
    },
    {
      id: 16,
      q: "Explain DNS (Domain Name System) lookup resolution step-by-step.",
      a: `**Simple Answer**

DNS translates human-friendly domain names (\`netflix.com\`) into computer-routable IP addresses (\`198.51.100.4\`).

**The 4-Step Resolution Walk**

1. **Browser / OS Cache**: Checks if the IP is already cached locally.
2. **Recursive Resolver (ISP / 8.8.8.8)**: If not cached, the computer asks the Recursive Resolver.
3. **Root Server (\`.\`)**: Resolver asks Root: *"Where is netflix.com?"* Root points to the **\`.com\` TLD Server**.
4. **TLD Server (\`.com\`)**: Resolver asks \`.com\` TLD: points to Netflix's **Authoritative Name Server**.
5. **Authoritative Name Server**: The official owner of the domain replies with the final IP address!

**Easy Trick to Remember**

Asking a receptionist, who asks the floor manager, who asks the department director, who hands you the desk number.`
    },
    {
      id: 17,
      q: "What is a Single Point of Failure (SPOF), and how do you design systems to eliminate it?",
      a: `**Simple Answer**

A Single Point of Failure (SPOF) is any **single component in a system whose failure will cause the entire system to stop functioning**.

**How to Eliminate SPOFs (The Golden Rule: Redundancy + Failover)**

1. **Load Balancers**: Deploy two load balancers in an **Active-Passive pair** using Virtual Router Redundancy Protocol (VRRP / Keepalived).
2. **Application Servers**: Always run at least **N + 1 stateless instances** across multiple availability zones.
3. **Databases**: Use **Multi-AZ Replica Sets** with automatic leader election.
4. **Data Centers**: Deploy multi-region architectures so if an entire AWS region (e.g., us-east-1) loses power, traffic shifts to us-west-2.

**Easy Trick to Remember**

Eliminating SPOFs = Twin-engine airplanes. If one engine fails mid-flight, the plane flies safely on the other.`
    },
    {
      id: 18,
      q: "What is Rate Limiting, and how does the Token Bucket algorithm work?",
      a: `**Simple Answer**

Rate Limiting controls the rate of traffic sent or received by a network to protect APIs from abuse, brute-force attacks, and DDoS crashes.

**How the Token Bucket Algorithm Works**

1. A bucket has a maximum capacity (e.g., **10 tokens**).
2. Tokens are added to the bucket at a constant fill rate (e.g., **2 tokens per second**).
3. When a request arrives:
   - If at least 1 token is in the bucket, **1 token is removed**, and the request passes through immediately!
   - If the bucket is empty (0 tokens), the request is dropped with **HTTP 429 Too Many Requests**!
4. **Superpower**: Allows healthy bursts of traffic (up to bucket capacity) while strictly capping sustained rate.

**Easy Trick to Remember**

Token bucket = An arcade token dispenser. You can spend 5 tokens in 5 seconds if you saved them up, but once empty, you must wait for the machine to drop new tokens.`
    },
    {
      id: 19,
      q: "Compare standard communication protocols: Long Polling, WebSockets, and Server-Sent Events (SSE).",
      a: `**Simple Answer**

* **Short Polling**: Client repeatedly asks server every 2 seconds: *"Any new data?"* Wasteful and laggy.
* **Long Polling**: Client sends an HTTP request. The server **holds the connection open** until new data arrives, sends response, and closes. Client immediately opens another long-poll request.
* **WebSockets**: A **persistent, bi-directional, full-duplex TCP connection**. Both client and server can send messages to each other at any microsecond with near-zero header overhead (Best for: Multiplayer gaming, live trading, collaborative whiteboards).
* **Server-Sent Events (SSE)**: A **persistent, unidirectional connection (Server -> Client only)** over standard HTTP. Ideal for live stock tickers, newsfeeds, and streaming ChatGPT AI responses!

**Easy Trick to Remember**

Long Polling = Waiting on hold on the phone. WebSockets = A live walkie-talkie conversation. SSE = Tuning into a radio broadcast.`
    },
    {
      id: 20,
      q: "What is the difference between SQL and NoSQL database scaling paradigms?",
      a: `**Simple Answer**

* **SQL (Relational)**: Scaled primarily **Vertically (Scale-Up)**. Because relations require ACID joins and foreign key constraints across tables, distributing an RDBMS across multiple servers is complex. Reads are scaled via Read Replicas; writes hit a single primary.
* **NoSQL (Document / Key-Value)**: Designed from day one to scale **Horizontally (Scale-Out)**. Data is denormalized and partitioned by partition/shard keys across hundreds of cheap commodity servers.

**Easy Trick to Remember**

SQL scales by buying a bigger rocket; NoSQL scales by launching a swarm of small drones.`
    },
    {
      id: 21,
      q: "What is SQL Read Replication, and how does it balance high-volume database performance?",
      a: `**Simple Answer**

Read Replication is an architectural pattern where you maintain **one Primary database that handles all write operations (INSERT, UPDATE, DELETE), and multiple Read Replica databases that handle all read queries (SELECT)**.

**How it Balances Performance**

In typical web apps (like social media or e-commerce), traffic is **95% Reads and 5% Writes**.
* The Primary server is freed from read query load, focusing 100% of its CPU on transactions.
* 5 read replicas behind a load balancer share the 95% read traffic.
* If read traffic doubles tomorrow, simply add 5 more read replicas!

**Easy Trick to Remember**

One author writes the newspaper edition; 10 paperboys deliver copies to the neighborhood.`
    },
    {
      id: 22,
      q: "Explain Heartbeats and Health Checks in distributed system clusters.",
      a: `**Simple Answer**

* **Heartbeat**: A periodic signal (e.g., sent every 1 second) transmitted by a node to a central coordinator announcing: **"I am alive and healthy!"**
* **Health Check**: An active probe sent by a load balancer to a service endpoint (\`GET /healthz\`) to verify the app can serve traffic.

**Failure Detection**

If a node misses 3 consecutive heartbeats (e.g., 3 seconds of silence):
1. The cluster marks the node as **DEAD**.
2. The load balancer instantly stops routing traffic to it.
3. In a replica set, an automatic election is triggered to replace it.
4. Auto-scaling groups spawn a fresh replacement container.

**Easy Trick to Remember**

Heartbeats = A security guard checking in on the walkie-talkie every hour. If they go silent, backup is dispatched.`
    },
    {
      id: 23,
      q: "What is the Circuit Breaker Pattern, and how does it protect cascading service failures?",
      a: `**Simple Answer**

The Circuit Breaker pattern wraps calls to external remote services. If the downstream service starts failing repeatedly, the circuit breaker **trips open and immediately fails fast without even making the network call**, preventing the calling service from exhausting its own threads and crashing.

**The 3 States of a Circuit Breaker**

1. **Closed (Normal)**: All requests flow through to the downstream service.
2. **Open (Tripped)**: When failure rate exceeds threshold (e.g., 50% errors), breaker trips OPEN. All requests return instant fallback errors **without touching the broken service**, giving it time to recover!
3. **Half-Open (Testing)**: After a cooldown timer (e.g., 30s), breaker lets a few test requests pass through. If they succeed, breaker resets to **Closed**; if they fail, it trips back to **Open**.

**Easy Trick to Remember**

Circuit Breaker = The electrical breaker in your basement. If an appliance shorts out, it cuts the circuit before your whole house catches fire.`
    },
    {
      id: 24,
      q: "What is the difference between API Gateway and a standard Load Balancer?",
      a: `**Simple Answer**

* **Load Balancer**: A low-level traffic distributor. Operates at Layer 4 (TCP) or basic Layer 7 (HTTP), focusing purely on distributing traffic evenly across server pools.
* **API Gateway**: An intelligent, application-level reverse proxy that contains **rich business logic features**: API authentication (JWT validation), rate limiting, request transformation, SSL termination, and API monetization analytics.

**Where they sit**

In enterprise architectures, a **Load Balancer sits at the very edge**, distributing traffic to a cluster of **API Gateways**, which in turn route to internal microservices!

**Easy Trick to Remember**

Load balancer = The parking lot attendant waving cars into lanes. API Gateway = The passport control officer inside the terminal.`
    },
    {
      id: 25,
      q: "Explain the architectural difference between REST and gRPC API designs.",
      a: `**Simple Answer**

* **REST**: Human-readable **JSON payloads transmitted over HTTP/1.1**. Standard, universal, supported by all browsers, but bulky text serialization.
* **gRPC**: Compact **Protocol Buffers binary serialization transmitted over HTTP/2 multiplexed streams**. Contract-first (defined via \`.proto\` files). **7x to 10x faster than REST** with built-in bidirectional streaming!

**When to use which?**

* Use **REST**: Public APIs, client-to-backend communication, frontend web applications.
* Use **gRPC**: High-throughput microservice-to-microservice internal communication behind the API gateway.

**Easy Trick to Remember**

REST = Sending written English letters. gRPC = High-speed binary fiber optic code between internal supercomputers.`
    },
    {
      id: 26,
      q: "What is Distributed Tracing, and why is it essential for monitoring microservices?",
      a: `**Simple Answer**

Distributed Tracing tracks the **end-to-end lifecycle of a single user request as it traverses across dozens of independent microservices, databases, and message queues**.

**The Trace ID**

When a request enters the API Gateway:
1. It is stamped with a unique **Trace ID** (and Span ID).
2. As Service A calls Service B, it forwards this Trace ID in the HTTP headers (\`X-Trace-Id\`).
3. All log entries across all 20 servers include this Trace ID.

**Why is it essential?**

If a checkout button takes 8 seconds to load, without distributed tracing, 10 different engineering teams will blame each other!
Distributed tracing generates a visual waterfall chart (Jaeger, Zipkin) showing:
* Auth Service: 20ms
* Inventory Service: 35ms
* Payment Gateway: **7,800ms** (Found the exact culprit instantly!).

**Easy Trick to Remember**

Distributed Tracing = A barcode stamped on a package so you can track every sorting facility it passed through.`
    },
    {
      id: 27,
      q: "What is Database Replication Lag, and how can it impact application state workflows?",
      a: `**Simple Answer**

Replication Lag is the **delay in milliseconds or seconds before a write made on the Primary database is replicated and reflected on Read Replicas**.

**The Disaster Workflow: "Read-Your-Own-Writes" Bug**

1. User updates their profile bio and clicks Save.
2. The \`UPDATE\` query executes on the **Primary** database.
3. The browser immediately refreshes and sends a \`SELECT\` query to a **Read Replica**.
4. Because the replica is 500ms behind, it returns the **old bio**!
5. User screams: *"My changes didn't save!"* and submits again.

**The Engineering Fix**

* **Read-After-Write Consistency**: For the first 5 seconds after a user performs a write, route that specific user's read queries directly to the **Primary database**, while all other read traffic continues hitting replicas!

**Easy Trick to Remember**

Replication lag = The delay between the news happening and the afternoon newspaper hitting your doorstep.`
    },
    {
      id: 28,
      q: "Explain the difference between SQL database normalization and NoSQL denormalization design choices.",
      a: `**Simple Answer**

* **SQL Normalization (Write-Optimized)**: Organizes data into small, distinct tables to **eliminate redundancy** and guarantee data integrity. Data is combined at read-time using expensive \`JOIN\` operations.
* **NoSQL Denormalization (Read-Optimized)**: **Intentionally duplicates data** across documents to eliminate the need for JOINs, allowing entire views to be fetched in a single O(1) disk read.

**Comparison**

| Metric | SQL Normalization | NoSQL Denormalization |
|---|---|---|
| Target Goal | Optimize for **Writes & Storage** | Optimize for **Blazing Fast Reads** |
| JOINs | Heavy use of JOINs | Zero JOINs (Data embedded) |
| Data Duplication | Strictly forbidden | Encouraged |
| Update Cost | Cheap (update 1 row in 1 table) | Expensive (must update duplicate fields everywhere) |

**Easy Trick to Remember**

Normalize for clean writing; Denormalize for instant reading.`
    },
    {
      id: 29,
      q: "What is an Idempotent API, and why is it critical for handling payment transactions?",
      a: `**Simple Answer**

An Idempotent API guarantees that **executing the exact same API request multiple times produces the EXACT SAME result as executing it once**.

**The Double-Charge Disaster**

1. Customer clicks "Pay $100".
2. Server charges the card, but right as it sends the confirmation response, the customer's mobile Wi-Fi drops!
3. The mobile app shows "Network Timeout" and automatically retries the payment request!
4. Without idempotency, the customer gets charged **$100 twice**!

**The Fix: Idempotency Keys**

1. The client generates a unique UUID (**Idempotency Key**) and sends it in the header: \`Idempotency-Key: 9b1deb4d...\`.
2. The server checks Redis: has this key been processed?
3. If processed, **the server skips payment processing and immediately returns the cached original receipt**!
4. The customer is charged strictly once.

**Easy Trick to Remember**

Idempotency Key = A stamped ticket. Even if you show the ticket 5 times at the door, you only enter the theater once.`
    },
    {
      id: 30,
      q: "What is a Distributed Consensus Protocol, and what are Raft and Paxos used for?",
      a: `**Simple Answer**

A Distributed Consensus Protocol is an algorithm that allows a **cluster of independent machines across an unreliable network to agree on a single shared state or leader**, even if some machines crash or network packets are delayed.

**What are Raft and Paxos used for?**

* **Leader Election**: Picking which node becomes the new Primary when the current leader dies.
* **Distributed State Machine Replication**: Ensuring that all nodes in a cluster (like etcd, Kubernetes, Consul, CockroachDB) apply transaction logs in the exact same deterministic sequence.

**Why Raft Replaced Paxos**

Paxos was mathematically famous but notoriously difficult to understand and implement correctly. **Raft** was designed by Stanford researchers with **understandability as its primary goal**, breaking consensus into distinct, understandable subproblems:
1. Leader Election (Heartbeats & Randomized election timeouts)
2. Log Replication
3. Safety guarantees.

**Easy Trick to Remember**

Consensus protocol = A jury reaching a verdict. Even if one juror is argumentative or late, the group follows formal rules to reach an undisputed legal consensus.`
    }
  ]
};
