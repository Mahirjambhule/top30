export const securevaultData = {
  title: "SecureVault Architecture",
  description:
    "Master zero-knowledge encryption, AES-256-GCM authenticated ciphers, client-side PBKDF2 key derivation, blind cloud storage, Brevo MFA relay, and Web Crypto APIs.",
  icon: "shield",
  questions: [
    {
      id: 1,
      q: "What is a Zero-Knowledge architecture, and how does SecureVault achieve it?",
      a: `**Simple Answer**

A Zero-Knowledge architecture means **the server and database have ZERO knowledge of the user's master password, encryption keys, or unencrypted data**. Even if hackers breach the database or a rogue employee inspects the servers, they see only scrambled, useless ciphertext!

**How SecureVault Achieves It**

1. **Client-Side Encryption**: When you upload a file, encryption happens **locally inside the user's browser (React via Web Crypto API)** using a key derived from your master password.
2. **Plain Text Never Leaves the Device**: The server ONLY ever receives encrypted binary blobs and random salts.
3. **Zero Key Storage**: The master password and encryption key are **never transmitted over the network and never saved to the database**.
4. Only the user with their password can derive the key to decrypt the files.

**Easy Trick to Remember**

Zero-Knowledge = You lock your valuables in a steel lockbox in your own bedroom, and only store the locked box in the bank vault. The bank has no key.`
    },
    {
      id: 2,
      q: "Why did you choose AES-256-GCM over traditional AES-256-CBC encryption?",
      a: `**Simple Answer**

AES-256-CBC only provides **Confidentiality (Privacy)**. AES-256-GCM provides **Confidentiality AND Authenticity (Integrity)** via an **Authentication Tag (Auth Tag)**.

**The Fatal Flaw of AES-CBC: Bit-Flipping & Padding Oracles**

In CBC mode, an attacker who intercepts the encrypted message can flip bits in the ciphertext. When the server decrypts it, the data is modified without anyone knowing! Attackers can also execute **Padding Oracle Attacks** to guess plaintext bytes.

**Why AES-GCM Wins (Authenticated Encryption)**

* **Built-in Auth Tag (16 bytes)**: Acts as a cryptographic checksum. If an attacker tampers with even a single bit of the encrypted file, decryption fails immediately with an error!
* **Hardware Acceleration**: GCM can be calculated in parallel, making it significantly faster on modern CPUs.

**Easy Trick to Remember**

CBC = A sealed envelope (someone can inject poison with a needle). GCM = A tamper-evident security pouch with a holographic serial seal.`
    },
    {
      id: 3,
      q: "Explain how PBKDF2 is used in your project and why it runs on the client side.",
      a: `**Simple Answer**

PBKDF2 (Password-Based Key Derivation Function 2) is a mathematical algorithm that **turns a human-rememberable password (e.g., "MySecretPass!23") into a cryptographically strong 256-bit encryption key**.

**Why it MUST run on the Client Side**

If PBKDF2 ran on the backend server, the user would have to send their plain-text master password across the internet to the server, **completely violating the Zero-Knowledge principle**!

By running PBKDF2 directly in the browser:
1. User enters password.
2. Browser runs 100,000 rounds of PBKDF2 hashing locally in Web Crypto API.
3. Produces a 256-bit AES encryption key in memory.
4. The password is wiped from memory, and the key encrypts the files locally!

**Easy Trick to Remember**

PBKDF2 is a mechanical juice press. You feed it a soft fruit (password), turn the crank 100,000 times, and out comes pure diamond concentrate (256-bit key).`
    },
    {
      id: 4,
      q: "What cryptographic parameters are stored in MongoDB Atlas, and why is this safe?",
      a: `**Simple Answer**

MongoDB Atlas stores metadata parameters:
1. **User Salt**: A random 16-byte string used for PBKDF2 key derivation.
2. **File Nonce / IV (Initialization Vector)**: A unique 12-byte random number used for AES-GCM.
3. **Authentication Tag**: A 16-byte integrity verification tag.
4. **Cloudinary File URL**: The pointer to the encrypted blob.

**Why is storing these completely safe?**

* In modern cryptography (Kerckhoffs's Principle), **security must NOT rely on keeping the Salt or IV secret**!
* A Salt only exists to defeat pre-computed Rainbow Tables; knowing the salt does not help an attacker guess the password.
* An IV only exists to ensure identical files produce different ciphertexts.
* Without the secret **Master Password** (which is never stored!), having the salt, IV, and tag is completely useless to an attacker!

**Easy Trick to Remember**

Storing the salt and IV is like printing the brand and model of a padlock on the outside. Knowing it is a MasterLock doesn't give you the key.`
    },
    {
      id: 5,
      q: "How does the blind hosting model with Cloudinary function?",
      a: `**Simple Answer**

In a Blind Hosting model, the third-party cloud storage provider (Cloudinary) **acts purely as a dumb storage locker for encrypted raw binary blobs, having zero visibility into file contents, file extensions, or image previews**.

**How it Functions**

1. Client encrypts \`my_tax_return.pdf\` into an encrypted binary stream: \`a8f93b...\`.
2. Client uploads the encrypted blob to Cloudinary as a generic raw file: \`resource_type: "raw"\`.
3. Cloudinary sees only meaningless binary static noise. Its image processing and thumbnail engines cannot parse it.
4. Even if Cloudinary suffers a massive corporate leak, your personal documents remain 100% encrypted and unreadable!

**Easy Trick to Remember**

Blind hosting = Renting a storage unit with opaque black curtains. The landlord holds the box, but has no idea whether it holds gold or socks.`
    },
    {
      id: 6,
      q: "What causes the 4.20s average latency for 10MB files, and how would you optimize it?",
      a: `**Simple Answer**

The 4.20s latency is caused by a **sequential multi-hop bottleneck**:
1. Client PBKDF2 key derivation (300ms)
2. In-browser client AES encryption of 10MB (200ms)
3. Upload from client to Python backend (1,500ms)
4. Upload from Python backend to Cloudinary (1,500ms)
5. MongoDB metadata save and response (200ms).

**How to Optimize It (Slashing time from 4.2s to 1.2s)**

1. **Direct-to-Cloudinary Presigned Uploads**:
   - Instead of uploading through the Python server (double-hop!), the Python server generates a **presigned Cloudinary upload signature**.
   - The browser uploads the encrypted blob **directly to Cloudinary**, eliminating one entire 1.5s network leg!
2. **Web Workers**:
   - Offload PBKDF2 and AES encryption to a background browser **Web Worker thread** so the React UI never stutters during encryption.
3. **Chunked Streaming**:
   - Stream and encrypt in 1MB chunks simultaneously while uploading.

**Easy Trick to Remember**

Avoid double-shipping: Don't mail a package from New York to Chicago just to forward it to Los Angeles. Ship directly from New York to LA.`
    },
    {
      id: 7,
      q: "How does the Brevo SMTP MFA relay work, and what is its latency overhead?",
      a: `**Simple Answer**

The Brevo (formerly Sendinblue) relay handles **Multi-Factor Authentication (MFA)** by generating a short-lived 6-digit OTP (One-Time Password) on the server, dispatching it via transactional email, and validating it before issuing an auth session.

**The Workflow & Latency**

1. User enters email + password. Server validates credentials (50ms).
2. Server generates cryptographically secure 6-digit OTP and hashes it into Redis with a **5-minute TTL**.
3. Server calls Brevo Transactional Email REST API via HTTP POST (**~250ms to 400ms network latency overhead**).
4. Brevo dispatches email through global SMTP relays to the user's inbox (typically arrives in 2 to 5 seconds).
5. User enters OTP on the frontend; server validates hash in Redis (2ms).

**Easy Trick to Remember**

Brevo MFA relay = A certified mail courier dispatched to hand-deliver a 5-minute security badge to your mailbox.`
    },
    {
      id: 8,
      q: "What is an Initialization Vector (IV/Nonce), and what happens if you reuse it in AES-GCM?",
      a: `**Simple Answer**

An IV (Initialization Vector), or **Nonce ("Number Used ONCE")**, is a random 12-byte value used alongside the encryption key to **ensure that encrypting the exact same file twice produces two completely different, unrecognizable ciphertexts**.

**The Catastrophic Danger of Nonce Reuse in AES-GCM**

> **Reusing a Nonce with the same key in AES-GCM completely destroys its cryptographic security!**

If an attacker captures two different ciphertexts encrypted with the **same Key and same Nonce**:
1. They can XOR the ciphertexts together to eliminate the key and recover the XOR of the plaintexts!
2. Worse: in GCM mode, reusing a nonce exposes the **GHASH authentication key**, allowing the attacker to **forge valid Authentication Tags and inject fake data at will!**

**Rule of Thumb**

Always generate a brand-new, cryptographically secure random 12-byte IV using \`crypto.getRandomValues(new Uint8Array(12))\` for EVERY single encryption operation!

**Easy Trick to Remember**

Nonce means "Number used ONCE". Reusing it is like using the exact same carbon copy receipt for two different bank withdrawals.`
    },
    {
      id: 9,
      q: "How do you securely stream or download an encrypted file from Cloudinary back to the client?",
      a: `**Simple Answer**

1. Client requests file metadata from the Python backend -> receives Cloudinary secure signed URL + Nonce + Auth Tag.
2. Browser fetches the encrypted raw binary blob from Cloudinary.
3. Client passes the encrypted ArrayBuffer, Nonce, and Auth Tag to the browser's **\`window.crypto.subtle.decrypt()\`** method using the client's cached derived key.
4. Web Crypto API verifies the Auth Tag (confirming zero tampering) and decrypts the bytes into plain text.
5. React creates an in-memory **Blob URL (\`URL.createObjectURL(blob)\`)** and triggers a browser download without writing unencrypted data to disk!

**Easy Trick to Remember**

Download the locked puzzle box, insert your local key to unlock it inside browser memory, and save the decrypted photo.`
    },
    {
      id: 10,
      q: "How do you protect the client-side derived key from Cross-Site Scripting (XSS) attacks?",
      a: `**Simple Answer**

If an attacker injects malicious JavaScript via XSS, they can steal variables from memory. We protect the derived key using **Defense-in-Depth**:

1. **Non-Extractable CryptoKey Objects**:
   - When generating the key via the Web Crypto API, set **\`extractable: false\`**!
   - JavaScript code can use the key to encrypt and decrypt, but **cannot export or read the raw key bytes**!
2. **In-Memory Volatile Scope**:
   - Store the key strictly in an isolated React closure / module variable. **NEVER save the key in \`localStorage\` or \`sessionStorage\`**!
3. **Strict Content Security Policy (CSP)**:
   - Enforce CSP headers: \`script-src 'self'\` to block all inline script injection and unauthorized third-party scripts.
4. **Auto-Wipe on Inactivity**:
   - Clear the key from memory after 15 minutes of inactivity, requiring the user to re-enter their master password.

**Easy Trick to Remember**

Make the key non-extractable so even if someone sneaks into the room, the key cannot be duplicated or carried out the door.`
    },
    {
      id: 11,
      q: "Why use Python for the backend instead of handling everything via a Serverless architecture?",
      a: `**Simple Answer**

* **Consistent Low Latency (No Cold Starts)**: Serverless functions (like AWS Lambda) suffer from **500ms to 2-second Cold Starts**, which ruins user experience for real-time auth and uploads.
* **Efficient Long-Lived Connections**: Python (FastAPI / Flask) maintains persistent connection pools to MongoDB Atlas and Redis, whereas serverless functions open and close connections on every invocation, causing **database connection exhaustion**.
* **Large File Streaming**: Serverless platforms enforce strict payload limits (AWS API Gateway caps requests at **10 MB**!). A dedicated Python backend streams 500 MB files effortlessly.

**Easy Trick to Remember**

Serverless is a temporary pop-up food stand; a dedicated Python backend is a permanent commercial kitchen designed for heavy volume.`
    },
    {
      id: 12,
      q: "What is the role of the 'Salt' in PBKDF2, and what happens if it is omitted?",
      a: `**Simple Answer**

A Salt is a **cryptographically secure random byte sequence (e.g., 16 bytes) unique to each user that is blended with the password before hashing**.

**What happens if it is omitted?**

Without a Salt:
1. **Rainbow Table Vulnerability**: Attackers use precomputed tables of billions of hashed passwords to crack your master key in 2 seconds.
2. **Identical Password Exposure**: If Alice and Bob both choose the password \`"Secret123"\`, their encryption keys would be 100% identical! An attacker who cracks Alice automatically unlocks Bob's vault!

With a unique salt, even if 10,000 users have the password \`"Secret123"\`, all 10,000 generate completely distinct, unique encryption keys!

**Easy Trick to Remember**

Salt = Adding a unique pinch of spices to every dish so two people ordering chicken get two completely different flavors.`
    },
    {
      id: 13,
      q: "Explain the concept of Brute-Force stretching using PBKDF2 iteration counts.",
      a: `**Simple Answer**

Key stretching is the practice of **intentionally making key derivation slow and computationally expensive for attackers while remaining painless for legitimate users**.

**The Math of Iteration Counts (e.g., 100,000 rounds)**

* For a legitimate user logging in: running 100,000 HMAC rounds takes **~150 milliseconds**. The user clicks login and doesn't notice the 0.15s delay.
* For a hacker with a GPU cluster trying to brute-force billions of passwords:
  - If a hash takes 1 microsecond: they can test **1,000,000,000 passwords per second** (cracked in minutes!).
  - With 100,000 PBKDF2 iterations taking 150ms: they can only test **a few thousand passwords per second**! Cracking the password would take **400 years**!

**Easy Trick to Remember**

Iteration count = Adding 100 combination locks to a vault door. Opening it once is easy for you, but trying every combination is an impossible lifetime chore for a burglar.`
    },
    {
      id: 14,
      q: "How does SecureVault prevent Man-in-the-Middle (MITM) attacks during initial login?",
      a: `**Simple Answer**

1. **Mandatory HTTPS / TLS 1.3**: All traffic is encrypted in transit using strong cipher suites, rendering network packet sniffers useless.
2. **HSTS (HTTP Strict Transport Security)**: The header \`Strict-Transport-Security: max-age=31536000; includeSubDomains; preload\` forces browsers to **NEVER connect over unencrypted HTTP**, defeating SSL-stripping attacks.
3. **Zero Password Transmission**: Even during initial login, the master password is never sent over the wire — only a secondary authentication verifier hash is transmitted!

**Easy Trick to Remember**

HSTS = A one-way security lock that forces your browser into an encrypted armored car before traveling on the internet highway.`
    },
    {
      id: 15,
      q: "What is the difference between Symmetric and Asymmetric encryption, and why did you use Symmetric for files?",
      a: `**Simple Answer**

* **Symmetric Encryption (AES-256)**: Uses the **EXACT SAME key** to encrypt and decrypt.
* **Asymmetric Encryption (RSA, ECC)**: Uses a **Key Pair** (Public Key to encrypt, Private Key to decrypt).

**Why Symmetric was chosen for files**

1. **Speed**: AES-256 is **1,000 times faster** than RSA. Encrypting a 50 MB video with RSA would melt your browser's CPU and take 30 seconds! AES encrypts 50 MB in 0.1 seconds using native CPU hardware instructions (AES-NI).
2. **File Size Limits**: RSA can only encrypt tiny pieces of data smaller than its key size (e.g., max 470 bytes for RSA-4096!). It is physically incapable of encrypting whole files directly.

**Easy Trick to Remember**

Symmetric = A high-speed electric vault door (for heavy files). Asymmetric = A tiny postal mail slot (for sharing keys).`
    },
    {
      id: 16,
      q: "How would your architecture change if a user wanted to securely share a file with a friend?",
      a: `**Simple Answer**

To share files without sharing your private master password, you upgrade to a **Hybrid Envelope Encryption Architecture**:

**The 4-Step Sharing Architecture**

1. Each user generates an **Asymmetric Key Pair (Public & Private Key)** upon registration. Public keys are stored publicly in MongoDB.
2. Each file is encrypted with a unique, random **Symmetric File Key (DEK - Data Encryption Key)**.
3. To share File A with Bob:
   - Alice fetches **Bob's Public Key**.
   - Alice encrypts the File Key using Bob's Public Key (**Envelope**).
   - Alice sends this encrypted envelope to the server.
4. When Bob logs in:
   - Bob decrypts the envelope using his **Private Key** to reveal the File Key.
   - Bob uses the File Key to decrypt the file!
   - Zero master passwords were ever exposed!

**Easy Trick to Remember**

Lock the file with a padlock, put the key inside an envelope addressed to Bob's public mailbox, and only Bob can unlock the envelope.`
    },
    {
      id: 17,
      q: "How does MongoDB Atlas handle index strategies for nonces and salts?",
      a: `**Simple Answer**

In MongoDB Atlas, nonces and salts are indexed based on their query patterns:
* **User Salt**: Indexed with a **Unique Compound Index on \`{ userId: 1, salt: 1 }\`** for instant O(1) user profile retrieval.
* **File Nonce**: Does NOT require its own standalone index because nonces are embedded directly inside the File document and retrieved as part of the file metadata query (\`find({ _id: fileId })\`).
* **TTL Indexes on Temp Auth Nonces**: MFA tokens and login challenge nonces are given a **TTL Index** (\`expireAfterSeconds: 300\`) so expired nonces are purged automatically from memory!

**Easy Trick to Remember**

Index what you search by (userId); let embedded data ride along for free inside the document.`
    },
    {
      id: 18,
      q: "What happens if a user completely forgets their SecureVault master password?",
      a: `**Simple Answer**

In a true, uncompromising Zero-Knowledge architecture: **THEIR DATA IS PERMANENTLY LOST AND UNRECOVERABLE!**

**Why?**

Because the master password is the ONLY source used to derive the AES encryption key. The server does not have the password, the database does not have the key, and no backdoor exists. Not even the lead database engineer or AWS can decrypt the files!

**The Real-World Industry Solution: Account Recovery Keys**

During registration, generate a **24-word BIP-39 Recovery Mnemonic Phrase**. An encrypted copy of the master key is stored wrapped with this recovery key. If the user forgets their password, they can use their written recovery phrase to unlock their vault. If they lose both, the data is gone forever.

**Easy Trick to Remember**

A real vault has no secret master key. If you throw the key in the ocean, the treasure stays locked in the safe forever.`
    },
    {
      id: 19,
      q: "How do you handle large file uploads in React without causing browser memory leakage?",
      a: `**Simple Answer**

Reading an entire 500 MB file into a single JavaScript variable using \`FileReader.readAsArrayBuffer()\` creates a massive memory spike that will **crash the browser tab with an Out-of-Memory (OOM) error**!

**The Solution: Chunked Stream Processing via File.slice()**

1. Use the **Blob.slice()** API to divide the file into small **5 MB chunks**.
2. Read and encrypt **one 5 MB chunk at a time** in browser memory.
3. Stream the encrypted chunk to the server.
4. Immediately allow the JavaScript Garbage Collector to free the previous chunk's memory before loading the next chunk!
5. Memory usage stays flat at **~10 MB** even when uploading a 2 GB file!

**Easy Trick to Remember**

Eat the watermelon one bite at a time; don't try to swallow the entire watermelon whole.`
    },
    {
      id: 20,
      q: "Explain why you integrated an external API like Brevo instead of building an internal SMTP server.",
      a: `**Simple Answer**

1. **Email Deliverability (Spam Folders)**: Running your own SMTP server on a cloud VM almost guarantees your emails land in the spam folder! Major providers (Gmail, Outlook) distrust self-hosted IPs. Brevo manages IP reputations, SPF, DKIM, and DMARC alignment.
2. **Infrastructure Complexity**: Managing an SMTP server requires handling retry queues, bounce tracking, TLS certificate renewals, and ISP throttling rules.
3. **Speed & Reliability**: Brevo provides a RESTful API over HTTPS that sends emails in milliseconds via dedicated relay clusters.

**Easy Trick to Remember**

Building your own SMTP server is like buying a jet airplane just to send a letter across town. Use FedEx (Brevo) instead.`
    },
    {
      id: 21,
      q: "What is the operational risk of a 'Replay Attack' on your MFA endpoint, and how do you block it?",
      a: `**Simple Answer**

A Replay Attack occurs when an attacker intercepts a valid 6-digit MFA OTP code or verification network request and **retransmits it later to gain unauthorized access**.

**How We Block It (The 3 Defenses)**

1. **Single-Use Invalidation (Burn on Read)**: The instant an OTP code is verified, it is **immediately deleted from Redis**. Replaying the same code 1 millisecond later returns \`400 Invalid or Expired Token\`!
2. **Strict Time-To-Live (TTL)**: OTP codes expire in **5 minutes** max.
3. **Attempt Throttling**: If a user enters an incorrect OTP 3 times, the entire session is locked for 15 minutes to defeat brute-force replay scripts.

**Easy Trick to Remember**

A movie ticket is ripped at the door. You cannot pick the ripped ticket off the floor and use it to enter the cinema again.`
    },
    {
      id: 22,
      q: "How does the Python backend handle CORS security for your React frontend?",
      a: `**Simple Answer**

Use the **\`CORSMiddleware\`** provided by FastAPI / Flask:

\`\`\`python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://securevault.myapp.com"], # Whitelist strictly our frontend!
    allow_credentials=True,
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)
\`\`\`

**Crucial Production Rule**

**NEVER use \`allow_origins=["*"]\` in an authentication or vault application!** Using a wildcard origin allows malicious third-party websites to make credentialed requests on behalf of your users!

**Easy Trick to Remember**

CORS configuration = A VIP guest list at the door. Only list your exact frontend domain; never let the bouncer say "anyone can enter".`
    },
    {
      id: 23,
      q: "What is an Authenticated Cipher text, and what are its three internal core outputs?",
      a: `**Simple Answer**

Authenticated Ciphertext is the output produced by an **AEAD (Authenticated Encryption with Associated Data)** cipher like AES-GCM. It guarantees both **Privacy (scrambled text)** and **Authenticity (tamper detection)**.

**The Three Core Outputs**

1. **Ciphertext**: The encrypted raw bytes (protects confidentiality).
2. **IV / Nonce**: The 12-byte initialization vector used to randomize the encryption (ensures uniqueness).
3. **Authentication Tag (Auth Tag / MAC)**: A 16-byte cryptographic checksum generated over the ciphertext. If even one byte of the ciphertext is modified in transit, the Auth Tag verification fails!

**Easy Trick to Remember**

Authenticated Ciphertext = The secret letter (Ciphertext) + The envelope stamp (Nonce) + The wax seal (Auth Tag).`
    },
    {
      id: 24,
      q: "How does SecureVault handle session management securely without stateful server cookies?",
      a: `**Simple Answer**

SecureVault uses **short-lived JSON Web Tokens (JWT) stored in \`HttpOnly, Secure, SameSite=Strict\` cookies** combined with Redis token revocation tracking:

1. User completes MFA.
2. Server issues an **Access Token (15-min expiry)** and a **Refresh Token (7-day expiry)**.
3. Set in \`HttpOnly\` cookies so JavaScript/XSS scripts can never touch them.
4. To log out or invalidate stolen sessions, the Refresh Token ID is blacklisted in Redis.

**Easy Trick to Remember**

A hotel key card with a 15-minute timer that renews at the elevator sensor as long as your reservation is active.`
    },
    {
      id: 25,
      q: "Why did you choose MongoDB Atlas instead of a relational SQL database like PostgreSQL?",
      a: `**Simple Answer**

1. **Flexible Polymorphic Metadata**: File documents in SecureVault store varying cryptographic parameters depending on file type (raw documents, images, multi-part chunk maps, video thumbnails). BSON document collections naturally accommodate schema variations without painful SQL migrations.
2. **Built-in TTL Expiration**: Native TTL indexes automatically purge temporary MFA challenges and download session tokens without writing cron jobs.
3. **Seamless Horizontal Scale**: Easy sharding across regions as file metadata scales to millions of records.

**Easy Trick to Remember**

MongoDB stores dynamic, varying file metadata folders naturally without forcing square pegs into round spreadsheet holes.`
    },
    {
      id: 26,
      q: "What is the structural role of the Web Crypto API in modern browser applications?",
      a: `**Simple Answer**

The Web Crypto API (\`window.crypto.subtle\`) is a **low-level, high-performance cryptographic interface built natively into all modern web browsers**.

**Why it is a Game-Changer**

Historically, web encryption relied on third-party JavaScript libraries (like CryptoJS), which were slow, vulnerable to side-channel timing attacks, and ran on the single JavaScript thread.

The Web Crypto API runs **in native C++ browser code with direct hardware CPU acceleration (AES-NI)**:
* Generates true random numbers (\`crypto.getRandomValues\`)
* Performs PBKDF2, AES-GCM, and RSA in microseconds
* Stores keys as **non-extractable CryptoKey handles**, making them immune to memory scraping!

**Easy Trick to Remember**

CryptoJS was a plastic toy toolkit; Web Crypto API is an industrial-grade titanium vault built into the browser foundation.`
    },
    {
      id: 27,
      q: "Explain how you would handle defensive rate-limiting on your Python login routes.",
      a: `**Simple Answer**

Use an in-memory **Redis sliding-window rate limiter** on authentication endpoints:

1. Keyed by **IP address + Email**: \`rate:login:<ip>:<email>\`.
2. Limit: Max **5 failed login attempts per 15 minutes**.
3. If limit exceeded:
   - Immediately return **HTTP 429 Too Many Requests** with header \`Retry-After: 900\`.
   - Prevent database queries from executing, protecting MongoDB and Brevo from brute-force spam.
4. Implement a **CAPTCHA (Cloudflare Turnstile)** on the 3rd failed attempt.

**Easy Trick to Remember**

Rate limiting on login = An ATM that locks your card after 3 wrong PIN attempts.`
    },
    {
      id: 28,
      q: "How do you ensure that when a user deletes a file, it is wiped from Cloudinary completely?",
      a: `**Simple Answer**

To guarantee true deletion:
1. **API Deletion Call**: The Python backend calls Cloudinary's Admin SDK:
   \`cloudinary.uploader.destroy(public_id, resource_type="raw", invalidate=True)\`.
2. **CDN Cache Invalidation**: The \`invalidate=True\` parameter forces Cloudinary to **purge all cached copies of the encrypted blob across all global edge CDN servers** within minutes.
3. **Database Deletion**: Delete the metadata record from MongoDB Atlas.
4. **Cryptographic Erasure**: Even if an edge backup somehow lingered, the encryption key only existed in the user's head — without the key, the residual bytes are mathematically indistinguishable from random noise!

**Easy Trick to Remember**

Delete the file from the cloud locker AND shred the encryption key so the file is double-dead.`
    },
    {
      id: 29,
      q: "What is Side-Channel Analysis, and how does AES-GCM protect against it?",
      a: `**Simple Answer**

A Side-Channel Attack is a security attack that cracks encryption **NOT by breaking the mathematical algorithm, but by measuring physical execution characteristics (like microsecond timing variations, power consumption, or CPU cache access patterns)**.

**How AES-GCM Protects Against It**

* **Constant-Time Execution**: Modern CPUs have native **AES-NI instructions** that execute AES-GCM operations in a constant number of CPU cycles, regardless of the key or data values.
* An attacker measuring network ping or server response time down to the nanosecond cannot detect any timing differences to deduce the secret key!

**Easy Trick to Remember**

Side-channel attack = Listening to the clicking sound of a safe's dial to guess the combination. Constant-time code makes every click sound completely silent and identical.`
    },
    {
      id: 30,
      q: "How do you evaluate the security success of this project against OWASP Top 10 vulnerabilities?",
      a: `**Simple Answer**

SecureVault systematically neutralizes the OWASP Top 10 web vulnerabilities:

1. **A01: Broken Access Control**: Zero-Knowledge client-side decryption ensures the server cannot access unauthorized files even if access control logic fails!
2. **A02: Cryptographic Failures**: AES-256-GCM + PBKDF2 (100k rounds) + random nonces eliminate weak ciphers and padding oracles.
3. **A03: Injection (SQL/NoSQL)**: Using Mongoose ODM with parameterized schema queries neutralizes NoSQL injection.
4. **A07: Identification and Auth Failures**: Brevo MFA OTP relay + rate limiting on login + short-lived HttpOnly JWTs defeat brute-force credential stuffing.
5. **A05: Security Misconfiguration**: Strict CORS whitelisting + HSTS headers + non-extractable Web Crypto keys.

**Easy Trick to Remember**

Zero-Knowledge architecture means that even in the worst-case scenario where the server is fully compromised, the user's data remains an unbreakable wall of encrypted math.`
    }
  ]
};
