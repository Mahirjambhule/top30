export const distributedTaskSchedulerData = {
  title: "Distributed Task Scheduler",
  description:
    "Master distributed task queue architecture, Redis BLMOVE atomic transfers, watchdog patterns, at-least-once delivery, pipeline optimizations, PostgreSQL concurrency, and Docker container orchestration.",
  icon: "clock",
  questions: [
    {
      id: 1,
      q: "What is a decoupled Producer-Consumer model, and why did you use it here?",
      a: `**Simple Answer**

A Producer-Consumer model separates the service that **creates tasks (the Producer / Web API)** from the services that **execute those tasks (the Consumers / Background Workers)** using a central queue (Redis).

**Why use it here?**

* **User Responsiveness**: When a user submits a heavy job (like generating an AI video or crunching big data), the Web API enqueues the job and immediately returns \`202 Accepted\` in 10ms. The user is never left staring at a spinning browser.
* **Independent Scalability**: If incoming traffic spikes 10x, you can scale up 20 worker containers without needing to scale up the web API.
* **Fault Tolerance**: If all workers crash, tasks sit safely buffered in the Redis queue until workers restart.

**Easy Trick to Remember**

Producer = The customer placing a takeout order at the counter. Consumer = The chef in the kitchen cooking at a steady pace.`
    },
    {
      id: 2,
      q: "How does isolating heavy background workloads prevent CPU starvation on the Node.js event loop?",
      a: `**Simple Answer**

Node.js is **single-threaded**. If a heavy CPU task (like parsing a 500 MB CSV or processing images) runs inside your main Express web server, **it monopolizes the thread for 10 seconds, freezing the Event Loop completely!** All other incoming user HTTP requests time out!

**How Isolation Prevents Starvation**

By moving heavy processing to **separate background worker processes/containers**:
1. The Express API process only does lightweight, non-blocking I/O (validating inputs and pushing task IDs to Redis in 1ms).
2. The background worker processes chew through the CPU-heavy calculations in isolation.
3. The Express web server remains blazingly fast and responsive at 60 frames per second!

**Easy Trick to Remember**

Don't cook a whole turkey on the customer reception desk. Move the cooking to the backyard kitchen.`
    },
    {
      id: 3,
      q: "Why is a naive queue implementation using RPOP or LPOP fundamentally unreliable?",
      a: `**Simple Answer**

\`RPOP\` (or \`LPOP\`) removes an item from the queue the instant it is fetched. **If the worker process crashes, loses power, or gets killed by an Out-Of-Memory (OOM) error 1 millisecond later, that task is GONE FOREVER!**

**The Disaster Scenario**

1. Queue has: \`[Task A, Task B]\`.
2. Worker runs \`RPOP\`: Task A is wiped out of Redis and loaded into Worker's RAM.
3. The server's power plug is pulled.
4. Worker dies. Task A was never finished, and it no longer exists in Redis.
5. **Permanent Data Loss!**

**The Reliable Solution**

Never pop directly into memory. Use an atomic move command that transfers the task into a **"Processing / In-Flight" list** at the exact moment it is fetched!

**Easy Trick to Remember**

\`LPOP\` is throwing the only copy of a letter out the window hoping the mailman catches it. If he drops it, it's lost forever.`
    },
    {
      id: 4,
      q: "What is Redis BLMOVE, and how does it implement atomic task handoffs?",
      a: `**Simple Answer**

\`BLMOVE\` (Blocking Left-Move) is an **atomic Redis command that pops an element from one list and pushes it into another list in a single, indivisible operation**, while blocking if the source list is empty.

**How it Implements Reliable Task Handoff**

\`\`\`text
BLMOVE  queue:pending  queue:processing  RIGHT  LEFT  timeout
\`\`\`

1. Task is popped from \`queue:pending\` AND pushed into \`queue:processing\` in **one atomic machine step**.
2. There is **zero intermediate state** where the task can vanish.
3. Even if the worker server explodes immediately after fetching, the task is **still safely preserved inside \`queue:processing\`** on Redis!
4. A watchdog process can inspect \`queue:processing\` and rescue any abandoned tasks.

**Easy Trick to Remember**

BLMOVE = Moving money between two bank accounts in a single atomic transaction. The money is never floating in limbo.`
    },
    {
      id: 5,
      q: "What does the 'B' in BLMOVE stand for, and how does it prevent polling overhead?",
      a: `**Simple Answer**

The "B" stands for **BLOCKING**.

**How it Prevents Polling Overhead**

* **Without Blocking (Naive Polling - \`LMOVE\` in a loop)**:
  - If the queue is empty, the worker runs an infinite loop querying Redis 5,000 times a second: *"Got tasks? No. Got tasks? No."*
  - This wastes 100% of CPU on both the worker and Redis!
* **With Blocking (\`BLMOVE\`)**:
  - If the queue is empty, the worker's TCP connection **goes to sleep and waits silently**.
  - The instant a producer pushes a new task to Redis, Redis **wakes up the sleeping worker connection and hands it the task instantly**!
  - Zero polling loops, zero wasted CPU, and zero network chatter.

**Easy Trick to Remember**

Polling = Asking: "Are we there yet?" every 2 seconds. Blocking = Telling the driver: "Wake me up when we arrive."`
    },
    {
      id: 6,
      q: "Explain At-Least-Once delivery semantics and how your system achieves 100% data preservation.",
      a: `**Simple Answer**

**At-Least-Once Delivery** guarantees that **every task will be processed at least once, even in the event of catastrophic server crashes, network splits, or power cuts**. (A task may occasionally be processed more than once, but will NEVER be dropped or lost).

**How This System Achieves It**

1. **Atomic Ingestion**: Producer writes task metadata to PostgreSQL and pushes task ID to Redis.
2. **Atomic Handoff**: Worker fetches task using \`BLMOVE\` into \`queue:processing\`.
3. **Acknowledgment Step**: The worker only deletes the task from \`queue:processing\` **AFTER** the task finishes successfully.
4. **Watchdog Rescue**: If a worker crashes halfway through, an autonomous **Watchdog** detects that the task has been stuck in \`queue:processing\` longer than the timeout threshold, and automatically moves it back to \`queue:pending\` to be retried!

Zero tasks can ever slip through the cracks.

**Easy Trick to Remember**

At-Least-Once = A courier who refuses to throw away the delivery receipt until the customer signs for the package.`
    },
    {
      id: 7,
      q: "What is the engineering trade-off of At-Least-Once delivery, and how do you handle it?",
      a: `**Simple Answer**

The unavoidable trade-off of At-Least-Once delivery is that **a task might occasionally be executed MORE THAN ONCE (Duplicate Execution)**.

*Scenario*: A worker finishes processing a $100 bank charge, but crashes right before it can send the "Acknowledge" signal to delete the task from the queue. The Watchdog assumes the worker died, re-queues the task, and another worker runs it again!

**How to Handle It: Idempotency!**

Every task handler must be designed to be **Idempotent** (safe to run multiple times):
1. **Unique Task ID**: Every task carries a unique UUID.
2. **Database Status Check**: Before charging, worker checks:
   \`\`\`sql
   UPDATE tasks SET status = 'COMPLETED' WHERE id = :id AND status != 'COMPLETED';
   \`\`\`
   If 0 rows were updated, the worker knows this task was already finished by someone else and skips it immediately!

**Easy Trick to Remember**

When you guarantee that nothing is lost, duplicates will happen. Protect yourself by stamping each task with an idempotency badge.`
    },
    {
      id: 8,
      q: "What is an autonomous watchdog pattern, and what specific problem does it solve?",
      a: `**Simple Answer**

The Autonomous Watchdog is a background monitor process that periodically inspects the system to **detect and rescue "Orphaned Tasks"** (tasks that were picked up by a worker that died mid-execution).

**The Problem it Solves**

When a worker running \`BLMOVE\` crashes due to a segfault or killed Docker container, the task sits trapped inside the \`queue:processing\` list forever. No other worker knows it's there.

The Watchdog acts as a recurring safety sweep:
1. Runs every 30 seconds.
2. Scans \`queue:processing\`.
3. Checks if any task has been in flight longer than the maximum allowed timeout (e.g., 5 minutes).
4. Rescues the orphaned task by pushing it back into \`queue:pending\` so healthy workers can pick it up!

**Easy Trick to Remember**

Watchdog = A lifeguard walking along the pool deck checking for swimmers who haven't come up for air.`
    },
    {
      id: 9,
      q: "How does the watchdog perform timestamp verification to safely identify orphaned tasks?",
      a: `**Simple Answer**

The Watchdog uses a **Redis Sorted Set (ZSET) or task metadata hash storing epoch timestamps** to track when each in-flight task began processing.

**The Mechanics**

1. When a worker grabs a task, it sets a score equal to the current timestamp:
   \`ZADD in_flight_tasks <current_timestamp> <taskId>\`
2. The Watchdog queries the Sorted Set for tasks older than the timeout threshold:
   \`\`\`text
   cutoff_time = current_time - 300_seconds
   ZRANGEBYSCORE in_flight_tasks -inf cutoff_time
   \`\`\`
3. Any task whose score is older than \`cutoff_time\` is officially declared an **Orphan**!
4. The Watchdog pulls those task IDs, resets their state, and re-queues them.

**Easy Trick to Remember**

Timestamp verification = A parking meter. If the meter expired 10 minutes ago, the parking officer writes a ticket and tows the car.`
    },
    {
      id: 10,
      q: "What is a Redis Pipeline, and how does it reduce network round-trip time (RTT)?",
      a: `**Simple Answer**

A Redis Pipeline is a client optimization technique that allows you to **bundle multiple distinct Redis commands together and send them to the Redis server in ONE single network packet**, reading all responses in one single return packet.

**The Network RTT Problem**

Normally, executing 100 Redis commands requires **100 sequential network round-trips**:
\`Send 1 -> Wait 1ms -> Reply 1 -> Send 2 -> Wait 1ms -> Reply 2...\`
Total time = **100 milliseconds**, with 99% of time wasted on network wire latency!

**With Pipelining**

\`\`\`javascript
const pipeline = redis.pipeline();
for (let i = 0; i < 100; i++) {
    pipeline.set(\`key:\${i}\`, i);
}
await pipeline.exec(); // 1 single network roundtrip! Total time = 1.5ms!
\`\`\`

Can speed up bulk operations by **50x to 100x**!

**Easy Trick to Remember**

Pipelining = Buying 10 groceries in one shopping cart trip instead of driving to the store 10 separate times for 1 item each.`
    },
    {
      id: 11,
      q: "How did you use Redis Pipelines to transactionally rescue orphaned tasks?",
      a: `**Simple Answer**

When the Watchdog identifies 50 orphaned tasks that need rescue, sending individual commands for each task across the network is slow and leaves a window for race conditions.

**The Pipelined Rescue Block**

We wrap the rescue in a pipeline:
1. \`LREM queue:processing 1 taskId\` (Remove from processing list)
2. \`LPUSH queue:pending taskId\` (Push back to pending queue)
3. \`ZREM in_flight_tasks taskId\` (Clear in-flight timestamp tracker)

By executing these inside a single pipeline batch (\`pipeline.exec()\`), all 50 tasks are rescued in a fraction of a millisecond with zero intermediate network stalls!

**Easy Trick to Remember**

Pipelined rescue = Lowering a rescue net to scoop up all stranded hikers at once instead of sending a helicopter 50 separate times.`
    },
    {
      id: 12,
      q: "What is the structural difference between a Redis Pipeline and a Redis Transaction (MULTI/EXEC)?",
      a: `**Simple Answer**

* **Redis Pipeline**: A **network optimization**. Bundles commands together to save network roundtrips. It is **NOT atomic**! Other commands from other clients can execute in between pipelined commands on the server.
* **Redis Transaction (\`MULTI\` / \`EXEC\`)**: An **atomic execution guarantee**. Guarantees that all commands between \`MULTI\` and \`EXEC\` will execute **strictly sequentially as an isolated block without ANY other client commands interrupting**.

**Comparison**

| Feature | Pipeline | Transaction (MULTI/EXEC) |
|---|---|---|
| Primary Goal | Slash network RTT latency | Guarantee atomic execution isolation |
| Interleaving? | Commands from others can interleave | **Zero interleaving** (strictly isolated) |
| Rollback? | No rollback on error | No rollback (Redis syntax errors drop, runtime errors continue) |

**Pro Tip**

You can combine both! A pipelined transaction sends \`MULTI ... EXEC\` in a single network round-trip for maximum speed and atomic safety.

**Easy Trick to Remember**

Pipeline = Putting 5 letters in one mailbox. Transaction = Locking the room so nobody else can speak while you read your 5 letters.`
    },
    {
      id: 13,
      q: "Why use Redis for a task queue instead of a dedicated tool like RabbitMQ or Kafka?",
      a: `**Simple Answer**

For small-to-medium distributed scheduling architectures, **Redis offers unmatched speed, simplicity, and low operational overhead**:

**Key Reasons**

1. **Sub-Millisecond In-Memory Speed**: Redis processes operations in microsecond memory speeds, dramatically faster than disk-backed brokers.
2. **Atomic Data Structures**: Native \`BLMOVE\`, \`LPUSH\`, and \`ZSET\` make implementing queues, delays, and priority scoring effortless.
3. **Zero Operational Bloat**: A lightweight Redis container runs on 20 MB of RAM. Running Apache Kafka requires ZooKeeper/KRaft, multi-gigabyte JVM memory, and complex partition management.
4. **Multi-Purpose Utility**: The same Redis instance can also serve as your application cache, rate limiter, and session store!

**Easy Trick to Remember**

Redis is a Swiss Army knife that gets the job done instantly; Kafka is an industrial shipping freighter meant for petabytes of streaming logs.`
    },
    {
      id: 14,
      q: "How does Redis handle data persistence if the Redis container itself crashes?",
      a: `**Simple Answer**

Although Redis is an in-memory database, it provides two persistent on-disk storage mechanisms to survive server crashes:

1. **RDB (Redis Database Snapshots)**:
   - Takes point-in-time binary snapshots of all memory and saves them to \`dump.rdb\` on disk at intervals (e.g., every 5 minutes).
   - *Advantage*: Compact, fast restarts.
   - *Risk*: Can lose the last few minutes of data if it crashes between snapshots.
2. **AOF (Append-Only File - Recommended for Queues)**:
   - Appends every single write command to a disk log in real-time.
   - Configure with \`appendfsync everysec\` (at most 1 second of data loss) or \`appendfsync always\` (zero data loss!).
   - On reboot, Redis replays the AOF log to reconstruct exact memory state.

**Docker Volume Mapping**

Map the Redis data folder to a persistent host volume (\`-v redis_data:/data\`) so data survives container restarts!

**Easy Trick to Remember**

RDB = Taking a photograph of your whiteboard every hour. AOF = Writing every pen stroke in a permanent ink ledger.`
    },
    {
      id: 15,
      q: "What is the role of PostgreSQL in this task scheduling architecture?",
      a: `**Simple Answer**

In this architecture, **Redis handles high-speed, volatile task queuing and queue orchestration**, while **PostgreSQL acts as the permanent, ACID-compliant Single Source of Truth for task state, audit history, and user data**.

**The Division of Labor**

* **Redis**: Fast, in-memory, transient. Holds active task IDs in \`queue:pending\` and \`queue:processing\`. Once a task is done, it is deleted from Redis.
* **PostgreSQL**: Durable, structured, relational. Stores the complete historical record:
  - Task ID, payload parameters, owner user ID
  - Execution history (started_at, completed_at, duration_ms)
  - Failure error stack traces and retry counts.

Even if Redis is completely flushed, PostgreSQL maintains 100% of your business data!

**Easy Trick to Remember**

Redis is the high-speed conveyor belt; PostgreSQL is the fireproof filing cabinet in the back office.`
    },
    {
      id: 16,
      q: "How do you manage database connection pooling between your Express API and PostgreSQL?",
      a: `**Simple Answer**

Instead of opening a new TCP connection on every incoming HTTP request, we use the **\`pg.Pool\` class from the \`pg\` (node-postgres) library** to maintain a pool of reusable connections.

**Implementation**

\`\`\`javascript
const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 20, // Max 20 concurrent connections
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000
});

// Automatically borrows a connection, queries, and releases back to pool!
const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [taskId]);
\`\`\`

**Why it is essential**

Opening a Postgres connection requires a heavy process fork on the Postgres server. The connection pool slashes query latency from **50ms down to 1ms**!

**Easy Trick to Remember**

Connection pool = A company car pool. Employees borrow a car for a 5-minute trip and return it, so the company doesn't have to buy 500 cars.`
    },
    {
      id: 17,
      q: "How do you prevent two concurrent workers from picking up and modifying the same task data in PostgreSQL?",
      a: `**Simple Answer**

Use SQL row-level locking with **\`SELECT ... FOR UPDATE SKIP LOCKED\`**!

**How it works**

\`\`\`sql
BEGIN;
SELECT id, payload 
FROM tasks 
WHERE status = 'PENDING' 
ORDER BY created_at ASC 
LIMIT 1 
FOR UPDATE SKIP LOCKED;

UPDATE tasks SET status = 'PROCESSING' WHERE id = :selected_id;
COMMIT;
\`\`\`

**The Magic of \`SKIP LOCKED\`**

* When Worker 1 selects a row \`FOR UPDATE\`, Postgres places an exclusive lock on that specific row.
* When Worker 2 runs the exact same query simultaneously, instead of hanging and waiting for Worker 1, **Postgres automatically SKIPS the locked row and grabs the next available free task**!
* Zero blocking, zero deadlocks, and zero duplicate processing!

**Easy Trick to Remember**

\`SKIP LOCKED\` = Walking into a public bathroom and skipping past stalls with locked doors to take the first open one.`
    },
    {
      id: 18,
      q: "What is Docker, and why is it essential for a distributed network architecture?",
      a: `**Simple Answer**

Docker is an open-source containerization platform that **packages an application and all its dependencies, system libraries, and configurations into a lightweight, standalone container** that runs identically on any machine.

**Why it is essential for distributed architectures**

1. **Eliminates "It works on my machine"**: Guarantees that Node.js 20, Redis 7, and PostgreSQL 16 run with the exact same OS environment on Mac, Windows, Linux, and Cloud.
2. **Process Isolation**: The Redis container, Express container, and Worker containers run in isolated sandboxes with their own virtual network interfaces.
3. **Instant Portability**: Spin up the entire multi-service distributed architecture with one command on any fresh cloud VM!

**Easy Trick to Remember**

Docker = A standardized shipping container. Whether on a ship, train, or truck, the contents inside remain completely protected and identical.`
    },
    {
      id: 19,
      q: "What is Docker Compose, and how did you use it to orchestrate your network mesh?",
      a: `**Simple Answer**

Docker Compose is a tool for **defining and running multi-container Docker applications using a single YAML file (\`docker-compose.yml\`)**.

**How it Orchestrates the Network Mesh**

1. **Automatic Private DNS Network**: Docker Compose automatically creates a private virtual network. Containers can talk to each other **using their service names as domain hostnames** (e.g., Express connects to \`redis:6379\` and \`postgres:5432\` without hardcoding IP addresses!).
2. **Coordinated Startup**: Boots PostgreSQL, Redis, Express API, and 3 Worker containers in a single command:
   \`docker-compose up -d\`
3. **Port Isolation**: Exposes only port 3000 (Express) to the public host, while keeping Redis and Postgres ports locked inside the private container network!

**Easy Trick to Remember**

Docker builds the individual instruments; Docker Compose is the conductor who brings the entire orchestra together.`
    },
    {
      id: 20,
      q: "How do you manage environment variables securely across your container network?",
      a: `**Simple Answer**

Manage environment variables using **a git-ignored \`.env\` file combined with Docker Compose variable substitution and Docker Secrets**.

**Best Practices**

1. **Never commit \`.env\` to Git**: Add \`.env\` to \`.gitignore\`. Commit a sanitized \`.env.example\` instead.
2. **Inject via Docker Compose**:
   \`\`\`yaml
   services:
     api:
       env_file: .env
       environment:
         - DATABASE_URL=postgres://\${DB_USER}:\${DB_PASS}@postgres:5432/scheduler
   \`\`\`
3. **Production Best Practice**: In production (Kubernetes / AWS ECS), inject variables dynamically using secure secret managers like **AWS Secrets Manager, HashiCorp Vault, or Doppler**.

**Easy Trick to Remember**

Keep secrets in sealed envelopes, never write passwords directly on the public office whiteboard.`
    },
    {
      id: 21,
      q: "How do Docker Volumes ensure data persistence for Redis and PostgreSQL?",
      a: `**Simple Answer**

Docker containers are **ephemeral by default**. When a container is deleted or upgraded, all data written inside its virtual file system is completely destroyed!

**Docker Volumes** map a dedicated directory on the **host machine's physical disk** into the container's storage path:

\`\`\`yaml
services:
  postgres:
    image: postgres:16
    volumes:
      - pg_data:/var/lib/postgresql/data # Persists on host disk!

volumes:
  pg_data: # Named Docker volume
\`\`\`

Even if you destroy, rebuild, or upgrade the Postgres container, the physical database data remains safe and sound on disk, mounting seamlessly to the new container!

**Easy Trick to Remember**

Docker container = A rented laptop. Docker volume = A USB thumb drive plugged into the side that keeps your files safe when the laptop is returned.`
    },
    {
      id: 22,
      q: "How would you dynamically scale the number of background workers using Docker Compose?",
      a: `**Simple Answer**

Use the **\`--scale\` flag** in Docker Compose!

**The Command**

\`\`\`bash
docker-compose up -d --scale worker=5
\`\`\`

**What Happens Under the Hood**

1. Docker Compose reads the \`worker\` service definition.
2. Spawns **5 independent worker containers** (\`worker_1\`, \`worker_2\` ... \`worker_5\`).
3. All 5 worker containers connect to the same shared Redis and PostgreSQL network.
4. Each worker executes its own \`BLMOVE\` loop, multiplying your background task throughput by 5x instantly!

**Easy Trick to Remember**

\`--scale worker=5\` = Calling 5 extra cashiers to open registers during a busy holiday rush.`
    },
    {
      id: 23,
      q: "How do you handle graceful shutdown in your Node.js worker processes?",
      a: `**Simple Answer**

Graceful Shutdown ensures that when a worker container receives a termination signal (\`SIGTERM\` or \`SIGINT\`) from Docker/Kubernetes, **it does NOT abruptly cut off mid-task, but finishes its active job before shutting down**.

**The 4-Step Graceful Shutdown Code**

\`\`\`javascript
let isShuttingDown = false;

process.on('SIGTERM', async () => {
    console.log("SIGTERM received. Starting graceful shutdown...");
    isShuttingDown = true; // 1. Stop taking new tasks from Redis!

    // 2. Wait for current active task to finish...
    await currentTaskPromise;

    // 3. Close database and Redis connections cleanly
    await pool.end();
    await redis.quit();

    console.log("Cleanup complete. Exiting.");
    process.exit(0); // 4. Exit cleanly!
});
\`\`\`

**Easy Trick to Remember**

Graceful shutdown = Finishing the slice of bread you are currently buttering, washing your knife, and turning off the lights before leaving the kitchen.`
    },
    {
      id: 24,
      q: "What is Backpressure, and how does your scheduler architecture manage it?",
      a: `**Simple Answer**

Backpressure is the resistance or signal that occurs when **data is being produced faster than downstream consumers can process it** (e.g., producers pushing 10,000 tasks/sec, but workers can only finish 500/sec).

**How This Architecture Manages Backpressure**

1. **Queue Buffer Absorption**: Redis lists act as an elastic buffer, soaking up the 10,000 tasks without crashing.
2. **Queue Length Monitoring**: Web APIs inspect queue length (\`LLEN queue:pending\`). If the queue exceeds safety thresholds (e.g., > 100,000 tasks):
   - Returns **HTTP 429 Too Many Requests** or slows down acceptance.
3. **Auto-Scaling Trigger**: An alert triggers horizontal auto-scaling, spawning additional worker containers to drain the queue.

**Easy Trick to Remember**

Backpressure = A bathtub drain. If the faucet is pouring water faster than the pipe drains, you either turn down the faucet or open a second drain.`
    },
    {
      id: 25,
      q: "What is the purpose of the `depends_on` property in a `docker-compose.yml` file?",
      a: `**Simple Answer**

The \`depends_on\` property expresses **startup order dependencies between services** in Docker Compose, ensuring database containers start before the applications that depend on them.

**Example**

\`\`\`yaml
services:
  api:
    build: ./api
    depends_on:
      postgres:
        condition: service_healthy # Waits until Postgres passes health check!
      redis:
        condition: service_started
\`\`\`

**Senior Developer Caveat**

In older Docker versions, \`depends_on\` only waited for the container to *start*, not for the database to be *ready to accept connections*. Always pair \`depends_on\` with a **\`healthcheck\`** condition!

**Easy Trick to Remember**

\`depends_on\` = Ensuring the stage lights are turned on before the singer walks onto the stage.`
    },
    {
      id: 26,
      q: "How would you design a Dead-Letter Queue (DLQ) feature for this scheduler?",
      a: `**Simple Answer**

A Dead-Letter Queue (DLQ) is a dedicated secondary queue where **tasks that fail repeatedly (poison pill tasks) are moved so they don't block the main queue in an infinite failure loop**.

**How to Implement It**

1. Every task document in Postgres tracks a \`retry_count\`.
2. When a worker fails a task:
   - If \`retry_count < 3\`: Increment count, apply **exponential backoff**, and re-queue in \`queue:pending\`.
   - If \`retry_count >= 3\`: Move task into **\`queue:dead_letter\`** and mark \`status = 'POISON_PILL'\` in Postgres!
3. Trigger an alert to on-call engineers to inspect the failed payload in the DLQ.

**Easy Trick to Remember**

DLQ = The hospital isolation ward. Patients with unknown contagious bugs are moved out of the general waiting room so everyone else can be treated.`
    },
    {
      id: 27,
      q: "How would you implement Task Prioritization using Redis lists?",
      a: `**Simple Answer**

To prioritize VIP tasks ahead of standard tasks, use **Multiple Priority Queues paired with Multi-Queue \`BLMOVE\` / \`BLPOP\`**!

**The Architecture**

1. Create 3 distinct Redis queues:
   - \`queue:critical\` (VIP users, payments)
   - \`queue:default\` (Standard orders)
   - \`queue:low\` (Email newsletters, cleanup)
2. Workers pop using multi-key order:
   \`\`\`bash
   BLPOP queue:critical queue:default queue:low 0
   \`\`\`
3. Redis checks the lists strictly from **left to right**!
   - As long as \`queue:critical\` has tasks, workers ONLY process critical tasks!
   - Workers only touch \`queue:default\` when critical is empty.

**Easy Trick to Remember**

Priority queues = The airport boarding line: First Class passengers board first, followed by Business, followed by Economy.`
    },
    {
      id: 28,
      q: "What is the difference between a Horizontal and a Vertical scaling approach for this specific system?",
      a: `**Simple Answer**

* **Vertical Scaling**: Upgrading the single machine hosting Redis and Postgres to 64 cores and 256 GB RAM. Simple, but hits a hardware and financial ceiling.
* **Horizontal Scaling**:
  - Scale Web APIs: Add 10 API containers behind Nginx load balancer.
  - Scale Workers: Spin up 50 worker containers reading from the same Redis queue.
  - Scale Redis: Use **Redis Cluster** for partitioned caching.
  - Scale Postgres: Add **Read Replicas** for query reporting.

**Easy Trick to Remember**

Vertical = One giant bulldozer. Horizontal = A fleet of 50 bobcat diggers.`
    },
    {
      id: 29,
      q: "How do you handle network partition failures between your worker containers and the Redis instance?",
      a: `**Simple Answer**

When a network cable glitch or Docker bridge drops between a worker and Redis:

1. **Client-Side Reconnect with Exponential Backoff**: The Redis client library (e.g., \`ioredis\`) automatically retries connection every 1s, 2s, 4s, up to a max threshold.
2. **Circuit Breakers**: If Redis is unreachable for > 10 seconds, the worker pauses its loops and trips a circuit breaker to avoid spamming the logs.
3. **Task Safety via Watchdog**: Any tasks the worker had partially moved will be safely detected and rescued by the Watchdog once the network heals.

**Easy Trick to Remember**

If your phone call drops in a tunnel, wait 3 seconds and redial; don't smash the phone.`
    },
    {
      id: 30,
      q: "What is Exactly-Once processing, and why is it notoriously difficult to guarantee in a distributed system?",
      a: `**Simple Answer**

Exactly-Once processing means **every message is guaranteed to be processed once, and ONLY once, with zero drops and zero duplicate side-effects**.

**Why it is notoriously difficult (The Two Generals' Problem)**

In a network of separate computers, network packets can be lost, delayed, or duplicated.
If a worker charges a credit card and sends an ACK across the network, but the network cable is cut that millisecond:
* Did the payment succeed? The coordinator doesn't know!
* If it retries, it might charge twice. If it doesn't retry, it might drop the transaction.

**How Industry Achieves "Effective Exactly-Once"**

You cannot guarantee physical exactly-once network transport, but you achieve **Effective Exactly-Once** by combining:
\`\`\`text
At-Least-Once Delivery + Idempotent Processing = Effective Exactly-Once!
\`\`\`

**Easy Trick to Remember**

You cannot stop a letter from being delivered twice in a storm; but you can ensure the recipient only opens and acts on it once.`
    }
  ]
};
