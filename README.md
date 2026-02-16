# Express + QStash Background Jobs Example

This project demonstrates how to build reliable background jobs in an
Express API using TypeScript and QStash.

It accompanies the tutorial:

**"How to Build Reliable Background Jobs in Express with TypeScript and
QStash"**

------------------------------------------------------------------------

## 🚀 What This Project Shows

-   Why heavy tasks should not run inside request handlers
-   How to publish background jobs using QStash
-   How to verify QStash webhook signatures
-   How automatic retries work
-   How to separate business logic from job publishing logic

This example simulates sending emails through a background job system.

------------------------------------------------------------------------

## 🛠 Tech Stack

-   Node.js
-   Express
-   TypeScript
-   Upstash QStash
-   dotenv

------------------------------------------------------------------------

## 📁 Project Structure

    src/
      app.ts
      index.ts
      controllers/
        jobs.controller.ts
        trigger.controller.ts
      routes/
        jobs.route.ts
      services/
        email.service.ts
        qstash.service.ts
      middleware/
        verifyQstash.ts

------------------------------------------------------------------------

## ⚙️ Setup

### 1️⃣ Clone the repository

``` bash
git clone https://github.com/your-username/express-qstash-jobs.git
cd express-qstash-jobs
```

### 2️⃣ Install dependencies

``` bash
npm install
```

### 3️⃣ Configure environment variables

Create a `.env` file in the root directory:

    QSTASH_URL=http://localhost:8082
    QSTASH_TOKEN=your_token_here
    QSTASH_CURRENT_SIGNING_KEY=your_current_key
    QSTASH_NEXT_SIGNING_KEY=your_next_key
    BASE_URL=http://localhost:8080

------------------------------------------------------------------------

## 🧪 Running in Local Development Mode

Start the QStash development server:

``` bash
npx @upstash/qstash-cli dev
```

Then start your Express server:

``` bash
npm run dev
```

------------------------------------------------------------------------

## ▶️ Trigger a Job

With the server running, trigger a background job:

``` bash
curl -X POST http://localhost:8080/api/jobs/trigger
```

You should see logs like:

    Sending email to user@example.com
    Email sent successfully

If the job fails, QStash will retry automatically.

------------------------------------------------------------------------

## 🔐 Security

The `/api/jobs/email` endpoint is protected using QStash signature
verification to ensure that only legitimate QStash requests can trigger
background jobs.

------------------------------------------------------------------------

## 🧠 Why This Matters

Running heavy tasks inside request handlers leads to:

-   Slow responses
-   Timeouts
-   Duplicate execution
-   Inconsistent systems

Using background jobs makes your APIs:

-   Faster
-   More reliable
-   Easier to scale
-   Safer to retry

------------------------------------------------------------------------

## 📚 Learn More

To understand the full architecture and reasoning behind this
implementation, read the complete tutorial:

👉 [How to Build Reliable Background Jobs in Express with TypeScript and QStash](https://thereliabledev.hashnode.dev/how-to-build-reliable-background-jobs-in-express-with-typescript-and-qstash?showSharer=true)

------------------------------------------------------------------------

## 📄 License

MIT
