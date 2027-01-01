# Campus Clinic

CSC337 Lab Final · Abdullah Nasir · FA23-BCS-007 · Variant 3 (Clinic slot / Appointment)

Students search clinic slots, book a visit and track its status. Staff review requests and advance their status. Each slot accepts one appointment. An occupied slot returns **409 Slot already taken**.

[Live application](https://campus-clinic-007.vercel.app) · [Health](https://campus-clinic-007.vercel.app/api/health) · [Rendering decisions](DECISIONS.md)

## Run locally

Use Node.js 22 and npm. Run `npm ci` and copy `.env.example` to `.env.local`. Set a different random value for each signing secret and set `EXAM_PASSWORD` to the exam password. The test accounts are `student1` and `staff1`. Run `npm run api` and `npm run dev` in separate terminals. Open http://localhost:3000.

`/resources` searches and paginates through the Express API. Slot pages use a 60-second regeneration interval. `/dashboard` shows the student's own appointments and rolls back failed mutations. `/staff` checks staff authorization in middleware, the page, and the API handlers.

The included Express and SQLite implementation adapts the CampusPass backend. Abdullah's original midterm source was unavailable. The hosted API stores its small SQLite database in private Vercel Blob storage and uses version checks when saving transactions. Configure `API_BASE_URL` on the Next.js project with the hosted API's HTTPS origin followed by `/api`. Set `NEXTAUTH_URL` and `NEXTAUTH_SECRET` on the frontend and `SESSION_SECRET` and `EXAM_PASSWORD` on the API, and attach the private Blob store to the API project.

## Verification

Run `npm run lint`, `npm run typecheck` and `npm run build`. Install Chrome or run `npx playwright install --with-deps chromium` before `npm test`. Playwright uses an isolated Express and SQLite API. See [test output](evidence/tests.png) and [correlated curl and Pino logs](evidence/logs.txt).

Run `npm run evidence:logs` to exercise both health responses and capture a real curl transcript. Health checks the upstream catalogue with a three-second timeout.

The live smoke test checked search, pagination, the clinic slot detail, custom 404, both test roles, appointment creation, the 409 conflict, staff cancellation and HTTP 200 health. The cancellation freed the test slot for the next run.

![Student appointment dashboard](evidence/booking.png)
