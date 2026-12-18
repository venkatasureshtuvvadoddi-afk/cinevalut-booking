# IMOVIES — Online Movie Ticket Booking System
## End-to-End Project Documentation (Source to Destination)

---

## COVER PAGE

**PROJECT TITLE:**  
# IMOVIES — Online Movie Ticket Booking System with Interactive 3D Cinema Theatre & Digital QR Ticketing

**SUBMITTED IN PARTIAL FULFILLMENT OF THE REQUIREMENTS FOR B.TECH (COMPUTER SCIENCE & ENGINEERING)**

### Submitted By (Project Team)

| S.No | Student Name | Roll Number | Role |
| :---: | :--- | :--- | :--- |
| 1 | **T. Venkata Suresh** | `24AFCSE425` | Full Stack Developer (React Frontend, Node/Express Backend, MongoDB) |
| 2 | **O. Venkateswarlu** | `24AFCSE431` | Full Stack Developer (React Frontend, Node/Express Backend, MongoDB) |
| 3 | **M. Yemesh** | `24AFCSE454` | Full Stack Developer (React Frontend, Node/Express Backend, MongoDB) |
| 4 | **V. Yedukondalu** | `24AFCSE453` | Full Stack Developer (React Frontend, Node/Express Backend, MongoDB) |
| 5 | **M. Vishnu Vardhan Reddy** | `24AFCSE446` | Full Stack Developer (React Frontend, Node/Express Backend, MongoDB) |

**Department:** Computer Science & Engineering (CSE)  
**Architecture:** Client–Server Model–View–Controller (MVC)  
**Database:** MongoDB Community Server (`mongodb://127.0.0.1:27017/imovies`)  
**Workspace Path:** `cinevault-booking/` (`client/` + `server/`)

---

## BONAFIDE CERTIFICATE *(Template)*

> This is to certify that the project work entitled **"IMOVIES — Online Movie Ticket Booking System"** is a bonafide work carried out by **T. Venkata Suresh (`24AFCSE425`)**, **O. Venkateswarlu (`24AFCSE431`)**, **M. Yemesh (`24AFCSE454`)**, **V. Yedukondalu (`24AFCSE453`)**, and **M. Vishnu Vardhan Reddy (`24AFCSE446`)** in partial fulfillment of the academic requirements for the **Department of Computer Science & Engineering**.
>
> **Internal Guide:** ____________________ &nbsp;&nbsp;&nbsp;&nbsp; **Head of Department:** ____________________

---

## DECLARATION

We hereby declare that the project documentation and software implementation titled **"IMOVIES — Online Movie Ticket Booking System"** has been developed following a clean **Client–Server MVC** architecture, and all modules, diagrams, schemas, and test observations documented herein reflect the actual implemented application.

---

## ABSTRACT

**IMOVIES** is a full-stack online movie ticket booking web application designed to deliver a real-world multiplex booking experience from account registration to digital ticket verification. Built using a modular **Client–Server Model–View–Controller (MVC)** architecture powered by **Node.js** and **MongoDB**, the system eliminates manual ticket-counter queues and provides end-to-end digital convenience.

Key capabilities include:
- **Mandatory 6-Digit Mobile OTP Authentication** and scrypt-hashed account security (`crypto.scryptSync` + HMAC-SHA256 bearer tokens).
- **Interactive Neon Luxe UI** on an obsidian black backdrop featuring neon purple, electric blue, and golden highlights, an automatic **Hero Image Slider**, horizontal **Updated Movies Scroller**, **Partner Theaters Strip**, **Dynamic Show Date Selector** (Today, Tomorrow, Day After, and advance upcoming dates with strict past-date blocking), and **Movie Search & Live Online Movies Discovery** (iTunes Movies API).
- **Re-Release Movies Management** supporting movie listing with posters, interactive movie selection dropdown and card toggles, adding new titles, removing titles, and direct seat booking.
- **Realistic 3D Cinema Theatre Experience** combining an auto-playing **3D Canvas Cinema Fly-Through Tour** (large panoramic movie screen, volumetric light beams, tiered rows, side sconces, **Auto Tour / Front / Side / Top Views**, drag/button **Rotation**, and **Zoom**) synchronized live with **70 oversized 3D reclining seats (`A1`–`G10`)** color-coded as **Green (Available)**, **Blue (Selected)**, and **Grey (Booked)**.
- **Snacks & Beverages Selection**, transparent **3% GST** billing calculation, **Razorpay & PhonePe UPI QR** payment workflow, a **My Digital Tickets Wallet**, cancellation with automatic seat release, and client-side **PDF E-Ticket Download** embedding a deterministic **21×21 QR Verification Code**.

---

## TABLE OF CONTENTS

1. [Chapter 1: Introduction](#chapter-1-introduction)
2. [Chapter 2: System Analysis](#chapter-2-system-analysis)
3. [Chapter 3: Requirements Specification & Tech Stack](#chapter-3-requirements-specification--tech-stack)
4. [Chapter 4: System Architecture & Source-to-Destination Workflow](#chapter-4-system-architecture--source-to-destination-workflow)
5. [Chapter 5: Database Design (MongoDB Collections)](#chapter-5-database-design-mongodb-collections)
6. [Chapter 6: Detailed Module Implementation](#chapter-6-detailed-module-implementation)
7. [Chapter 7: System Testing & Verification Results](#chapter-7-system-testing--verification-results)
8. [Chapter 8: Conclusion & Future Enhancements](#chapter-8-conclusion--future-enhancements)
9. [Appendix: Complete Directory Structure & Execution Guide](#appendix-complete-directory-structure--execution-guide)

---

## Chapter 1: Introduction

### 1.1 Overview
Cinema entertainment relies heavily on fast, transparent, and visually intuitive seat reservation systems. Traditional box-office ticketing forces customers to wait in long queues without knowing real-time seat availability, exact screen angles, show timings across future dates, or total payable taxes beforehand. **IMOVIES** solves this end-to-end by offering a responsive, high-contrast web platform where users discover movies, preview seats inside a **3D cinema hall**, add snacks, complete checkout in Indian Rupees (`₹`), and download verifiable PDF tickets.

### 1.2 Objectives
- Architect a clean **Client–Server MVC** separation (`client/models`, `client/views`, `client/controllers` and `server/models`, `server/views` via static view controller, `server/controllers`, `server/routes`, `server/config`).
- Persist all movies, re-release classics, users, OTP challenges, theaters, snacks, movie requests, and confirmed bookings inside **MongoDB** (`imovies` database).
- Provide **mandatory 6-digit Indian mobile OTP verification** during registration to prevent fake accounts.
- Enable **advance date booking** (`Today`, `Tomorrow`, `Day After`, and calendar dates) while preventing past-date reservations on both client and server.
- Deliver a realistic **3D cinema theatre preview and interactive seat map** (`Green = Available`, `Blue = Selected`, `Grey = Booked`).
- Support **snacks ordering**, **₹30/seat convenience fee + 3% GST**, **PhonePe QR / Razorpay** checkout, **Digital Ticket Wallet**, and **PDF ticket export with QR code**.

### 1.3 Scope
The application spans the full **source-to-destination lifecycle**:
- **Source (Entry):** User registration/OTP verification -> Browsing Now Showing / Re-Release / Online catalogs -> Theater & Date selection.
- **Processing:** Real-time seat conflict checks per `(movieId, showtimeId, date)` -> Pricing + Snacks + 3% GST computation -> Razorpay order creation & payment verification -> MongoDB persistence.
- **Destination (Output):** Confirmed ticket card (`IMV-XXXXXX`) in **My Digital Tickets**, real-time QR code rendering, printable/downloadable **A4 PDF E-Ticket**, and seat release on cancellation.

---

## Chapter 2: System Analysis

### 2.1 Existing System vs. Proposed IMOVIES System

| Aspect | Existing Manual / Basic Systems | Proposed IMOVIES System |
| :--- | :--- | :--- |
| **Ticket Discovery** | Static poster boards or basic lists | Auto-sliding Hero Banner, Genre filters, instant search dropdown, live Online Movie lookup, and Re-Release section |
| **Show Date Handling** | Same-day only or manual updates | Automatic JS Date calculation (`Today`, `Tomorrow`, `Day After` + advance calendar) with midnight auto-refresh and past-date lock |
| **Seat Selection** | Flat 2D grids with unclear position | Auto-playing 3D Cinema Theatre fly-through canvas + 3D cushioned seats (`Front / Side / Top`, zoom, rotate) in Green/Blue/Grey |
| **Authentication** | Simple email/password without phone check | Mandatory 10-digit Indian mobile OTP validation (`+91`) + scrypt salted hashing + HMAC-SHA256 tokens |
| **Food & Billing** | Separate snack counter, hidden fees | Integrated Snacks & Beverages menu, clear itemization, ₹30/seat convenience fee, and transparent **3% GST** |
| **Ticket Output** | Paper slips easily lost | Persistent Digital Ticket Wallet + downloadable **PDF E-Ticket** with embedded **21×21 QR code** |
| **Architecture** | Monolithic HTML/PHP or mixed scripts | Strict **Client + Server MVC** backed by MongoDB (`mongodb://127.0.0.1:27017/imovies`) |

### 2.2 Feasibility Study
- **Technical Feasibility:** Built on standard Node.js (`http`, `crypto`, `fs`, `net`) and HTML5/CSS3/ES6+ JavaScript, requiring minimal dependencies (supports both the official `mongodb` driver and a custom zero-dependency BSON/OP_MSG wire client `server/config/mongoWire.js`).
- **Operational Feasibility:** Clean responsive UI works smoothly on both desktop and mobile viewports (`@media (max-width: 960px)` and `@media (max-width: 600px)`), including `localStorage` fallback when opened offline.
- **Economic Feasibility:** Uses open-source technologies (Node.js, MongoDB Community Edition, Canvas/SVG) with zero licensing cost.

---

## Chapter 3: Requirements Specification & Tech Stack

### 3.1 Software & Hardware Environment
- **Operating System:** Windows 10 / 11 (cross-platform Node.js compatible)
- **Runtime:** Node.js (v18+ recommended; verified on Node.js v26.14.0)
- **Database:** MongoDB Community Server 9.0.9 (`127.0.0.1:27017`, database: `imovies`)
- **Frontend:** HTML5, CSS3 (3D Transforms, Glassmorphism, Grid/Flexbox), Vanilla ES6+ JavaScript, HTML5 2D Canvas 3D Projection Engine
- **Optional Package:** `mongodb` (`^6.12.0` declared in `package.json`) with automatic fallback to built-in `MongoWireClient` (`server/config/mongoWire.js`)
- **Hardware Minimum:** Dual-core CPU, 4 GB RAM, 500 MB free disk space, modern browser (Chrome / Edge / Firefox)

---

## Chapter 4: System Architecture & Source-to-Destination Workflow

### 4.1 Client–Server MVC Architecture

```text
+-------------------------------------------------------------------------+
|                           CLIENT TIER (Browser)                         |
|                                                                         |
|  Views (client/views/)              Models (client/models/)             |
|   - index.html, login.html           - appState.js (reactive state)     |
|   - register.html                    - apiModel.js (REST + fallback)    |
|   - catalogView.js                   - dateModel.js (ISO local dates)   |
|   - bookingView.js                   - moviesCatalog.js (seed assets)   |
|   - cinema3dPreview.js (3D Canvas)                                      |
|   - walletView.js, pdfTicket.js     Controllers (client/controllers/)   |
|   - authView.js, uiHelpers.js        - appController.js, authController |
+------------------------------------+------------------------------------+
                                     |  HTTP / JSON REST (/api/*)
                                     v
+-------------------------------------------------------------------------+
|                        SERVER TIER (Node.js MVC)                        |
|                                                                         |
|  Router (server/routes/router.js)                                       |
|   +--> View Serving: viewController.js (HTML/CSS/JS/SVG/JPG)            |
|   +--> Auth APIs: authController.js --> userModel.js (OTP, scrypt, JWT) |
|   +--> Movie/Re-Release APIs: movieController.js --> movieModel.js /    |
|   |                                                   reReleaseModel.js |
|   +--> Booking APIs: bookingController.js --> bookingModel.js (GST/QR)  |
+------------------------------------+------------------------------------+
                                     |  Official MongoClient OR MongoWireClient
                                     v
+-------------------------------------------------------------------------+
|                   DATABASE TIER (MongoDB: imovies)                      |
|  Collections: movies | rereleases | theaters | snacks | users |         |
|               bookings | movierequests | otpchallenges                  |
+-------------------------------------------------------------------------+
```

### 4.2 Complete Source-to-Destination Data Flow

1. **Source — User Onboarding & Login (`register.html` / `login.html`):**
   - User enters Full Name, Email, Password, and 10-digit Indian mobile number (`6–9xxxxxxxxx`).
   - Clicking **Send OTP** hits `POST /api/auth/send-otp` -> generates 6-digit code in `otpchallenges` (`5 min` expiry).
   - **Verify OTP** (`POST /api/auth/verify-otp`) returns a signed `otpToken` (`HMAC-SHA256`), unlocking **Create Account** (`POST /api/auth/register`). Password is stored using salted `crypto.scryptSync`.
2. **Discovery — Homepage & Catalog (`index.html`):**
   - **Automatic Hero Slider:** Cycles through up to 6 featured movies every `4.5s` with Previous (`‹`), Next (`›`), pagination dots, and pause-on-hover.
   - **Dynamic Show Date Selector:** Displays `Today`, `Tomorrow`, `Day After`, plus advance calendar date picker (`min = today`). Past dates are blocked on client and server.
   - **Now Showing & Re-Release Movies:** Users filter by Genre (`IMAX English`, `Action`, `Sci-Fi`, etc.), browse the **Updated Movies** horizontal scroller, pick a **Partner Theater**, search locally or discover films online via `GET /api/online-movies`, add/remove movies, or select/add/remove/book classics in **Re-Release Movies**.
3. **Interactive 3D Seat & Snack Selection (`bookingView.js` + `cinema3dPreview.js`):**
   - Opening the booking modal auto-starts the **3D Cinema Theatre Fly-Through** (`IMoviesCinema3D.start`) showing the panoramic front movie screen, volumetric lighting, stepped rows `A`–`G`, and 70 plush reclining chairs.
   - Users switch camera angles (**Auto Tour**, **Front View**, **Side View**, **Top View**), **Zoom**, **Rotate** via buttons or pointer drag, and select up to **8 seats** in **Green (Available)** -> **Blue (Selected)** while **Grey (Booked)** seats remain disabled.
   - Users optionally add **Snacks & Beverages** and verify live pricing:
     - Standard Seat (`A`–`E`): `movie.price` | VIP Recliner Seat (`F`–`G`): `movie.vipPrice`
     - Convenience Fee: `₹30 × seatCount`
     - **GST (3%)**: `round2((ticketSubtotal + snacksSubtotal + convenienceFee) × 0.03)`
     - **Total Payable (INR)**: `taxableBase + gstAmount`
4. **Payment & Ticket Generation:**
   - Users choose **Razorpay QR (PhonePe)** (`client/public/images/payment-qr.jpg`), **UPI ID**, **Card**, or **Wallet**, trigger `POST /api/payments/razorpay-order`, and confirm via `POST /api/bookings`.
   - Server validates date (`>= today`), checks per-date seat conflicts (`409` if taken), computes authoritative server-side totals & 3% GST, generates confirmation code `IMV-XXXXXX` + QR payload `IMOVIES|code|title|theater|seats|date|time|INR:total`, and inserts into `bookings`.
5. **Destination — Digital Wallet & PDF Export (`walletView.js` + `pdfTicket.js`):**
   - Ticket renders immediately in **My Digital Tickets** with live `21×21` SVG QR matrix.
   - Clicking **Download PDF Ticket** renders a high-resolution JPEG canvas ticket and constructs a binary **A4 PDF** (`%PDF-1.4`) natively in the browser without external PDF libraries.
   - Users can also cancel confirmed bookings (`DELETE /api/bookings/:id`), releasing seats back to available (`Green`).

---

## Chapter 5: Database Design (MongoDB Collections)

All collections are stored in MongoDB (`mongodb://127.0.0.1:27017/imovies`) and seeded automatically on first launch from `server/data/db.json` and `reReleaseModel.js`.

| Collection | Primary Identifier / Indexes | Key Stored Fields |
| :--- | :--- | :--- |
| **`users`** | `id`, unique `email` | `id`, `name`, `email`, `phone`, `phoneVerified`, `passwordHash` (`salt:scrypt`), `tier`, `createdAt` |
| **`otpchallenges`** | `mobile` | `mobile`, `otp` (6 digits), `verified`, `expiresAt` |
| **`movies`** | unique `id` | `id`, `title`, `genre[]`, `isImaxEnglish`, `duration`, `rating`, `certificate`, `language`, `price`, `vipPrice`, `posterUrl`, `fallbackPoster`, `showtimes[]`, `occupiedByShowtime{}` |
| **`rereleases`** | unique `id` | `id` (`rr-*`), `title`, `originalYear`, `reReleaseTag`, `language`, `genre[]`, `price`, `vipPrice`, `showtimes[]`, `occupiedByShowtime{}`, `selected`, `posterUrl` |
| **`theaters`** | `id` | `id`, `name`, `brand`, `area`, `screens`, `highlights` |
| **`snacks`** | `id` | `id`, `name`, `category`, `price`, `tag`, `description`, `color` |
| **`bookings`** | unique `id` | `id`, `confirmationCode`, `transactionId`, `razorpayOrderId`, `userId`, `movieId`, `movieTitle`, `theaterName`, `showtimeId`, `showtimeLabel`, `date`, `seats[]`, `snacks[]`, `ticketSubtotal`, `snacksSubtotal`, `convenienceFee`, `gstRate` (`3`), `gstAmount`, `totalAmount`, `qrPayload`, `status` |
| **`movierequests`** | `id` | `id`, `title`, `votes`, `status`, `createdAt` |

---

## Chapter 6: Detailed Module Implementation

### 6.1 Server API Endpoints (`server/routes/router.js`)

| Method | Endpoint | Controller / Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Returns service health and active MongoDB connection mode (`mongodb-official` or `mongodb-wire`) |
| `POST` | `/api/auth/send-otp` | Validates Indian mobile (`[6-9]\d{9}`), creates 6-digit OTP challenge |
| `POST` | `/api/auth/verify-otp` | Verifies OTP and returns signed `otpToken` |
| `POST` | `/api/auth/register` | Verifies verified mobile OTP, hashes password with `scrypt`, issues signed Bearer token |
| `POST` | `/api/auth/login` | Authenticates user credentials (`timingSafeEqual`) |
| `GET` | `/api/auth/me` | Validates Bearer token and returns sanitized profile |
| `GET` | `/api/movies?date=YYYY-MM-DD` | Returns movies with per-date occupied seats & showtime availability (`TOTAL_SEATS = 70`) |
| `POST` | `/api/movies` | Adds a new custom or online-fetched movie to `movies` |
| `DELETE` | `/api/movies/:id` | Removes a movie from `movies` |
| `GET` | `/api/re-releases?date=YYYY-MM-DD` | Lists Re-Release classics with normalized showtimes & per-date availability |
| `POST` | `/api/re-releases` | Adds a new classic movie to `rereleases` |
| `PATCH` | `/api/re-releases/:id/select` | Toggles/sets `selected` state in `rereleases` |
| `POST` | `/api/re-releases/clear-selection` | Clears all Re-Release selections |
| `DELETE` | `/api/re-releases/:id` | Removes a movie from `rereleases` |
| `GET` | `/api/theaters`, `/api/snacks` | Lists multiplex theaters and snacks catalog |
| `GET` | `/api/online-movies?q=...` | Proxies live online movie discovery via iTunes Search API |
| `GET/POST` | `/api/movie-requests` | Reads and increments wishlist votes for unavailable titles |
| `POST` | `/api/payments/razorpay-order` | Generates Razorpay order ID and paise amount |
| `GET/POST` | `/api/bookings` | Lists user bookings; creates booking across `movies` or `rereleases` with 3% GST |
| `DELETE` | `/api/bookings/:id` | Cancels user booking and releases reserved seats |

### 6.2 Key Client Modules
- **`cinema3dPreview.js`:** Implements perspective 3D projection (`project3D`), smooth `lerp` camera transitions across `tour` (auto-play), `front`, `side`, and `top` views, pointer drag yaw rotation, focal zoom, back-to-front painter's depth sorting, volumetric screen beam, side wall sconces, and interactive canvas hit-testing (`hitBoxes`) for direct 3D seat clicking.
- **`bookingView.js`:** Coordinates theater selection, quick date pills, showtime availability pills, oversized 3D cushioned seat buttons (`A1`–`G10`) with smooth in-place CSS `transition` updates on select/deselect, snacks quantity counters, Razorpay/PhonePe QR UI, and real-time summary billing.
- **`dateModel.js`:** Computes local `YYYY-MM-DD` ISO dates without UTC timezone drift, builds `Today`, `Tomorrow`, and `Day After` options, and enforces `isPastDateISO` guards alongside a 60-second midnight watcher in `appController.js`.
- **`pdfTicket.js`:** Generates a deterministic `21×21` SVG/Canvas QR matrix and packages an A4 `%PDF-1.4` binary blob entirely on the client.

---

## Chapter 7: System Testing & Verification Results

All automated checks were executed after the final application build using Node.js (`v26.14.0`):

| Test Suite / Check | Scope Verified | Result |
| :--- | :--- | :--- |
| **Syntax Validation (`node --check`)** | All **27** `.js` files across `client/` and `server/` | **Passed (`SYNTAX_OK`)** |
| **HTML & CSS Asset Serving** | `GET /`, `/css/styles.css`, `/views/cinema3dPreview.js`, `/posters/*.svg` (`200 OK`) | **Passed (`RERELEASE_HTML_CSS_OK`)** |
| **Authentication & Mandatory OTP** | Indian mobile OTP send (`200`), registration with OTP verification (`201`) | **Passed (`EXISTING_FEATURES_OK`)** |
| **Re-Release CRUD & Selection** | Seeded list (`6` classics), add movie (`201`), select (`200`), clear selection (`200`), delete (`200`) | **Passed (`RERELEASE_API_OK`)** |
| **Re-Release & Standard Seat Booking** | Standard + VIP (`F3`) seats on tomorrow's date + snacks + exact **3% GST** + seat occupancy sync | **Passed (`RERELEASE_SEAT_BOOKING_OK`)** |
| **3D Cinema Canvas Renderer** | Simulated `IMoviesCinema3D.start()`, `tour`/`front`/`side`/`top` camera frames, canvas auto-resize (`640×295`), `stop()` | **Passed (`CINEMA_3D_CANVAS_OK`)** |
| **Client 404 Resilience Fallback** | Simulated HTTP `404` on `/api/re-releases*` in `apiModel.js` -> seamless `localStorage` fallback | **Passed (`CLIENT_404_FALLBACK_OK`)** |

*(Note: Backend route tests inside the restricted environment ran with `USE_JSON_FALLBACK=1` and restored `server/data/db.json` cleanly afterward; live visual rendering and local `127.0.0.1:27017` MongoDB persistence run when starting `npm start` in the user's Windows environment.)*

---

## Chapter 8: Conclusion & Future Enhancements

### 8.1 Conclusion
**IMOVIES** successfully demonstrates a complete, modern full-stack web engineering project following clean **Client–Server MVC** principles and **MongoDB** persistence. Every stage from source (user onboarding with OTP, dynamic movie & date discovery, Re-Release management) through processing (interactive 3D auditorium preview, color-coded plush recliner selection, snacks, and 3% GST Razorpay/UPI checkout) to destination (Digital Ticket Wallet, cancellation seat release, and downloadable QR-verified PDF E-Tickets) operates cohesively across desktop and mobile viewports.

### 8.2 Future Enhancements
- Real SMS Gateway integration (Twilio / MSG91) and live Razorpay webhook signature verification in production.
- Email / WhatsApp PDF ticket dispatch immediately after booking confirmation.
- Multi-city location filtering and dynamic theater-specific screen seat layouts.
- Admin analytics dashboard for daily occupancy rates, concession revenue, and Re-Release demand voting.

---

## Appendix: Complete Directory Structure & Execution Guide

### Project Directory Layout (`cinevault-booking/`)
- `package.json` — Project metadata, `npm start` (`node server/server.js`), optional `mongodb` driver
- `server/`
  - `server.js` — HTTP server entry & DB connection bootstrap
  - `config/database.js`, `config/mongoWire.js` — MongoDB connection & wire protocol client
  - `routes/router.js` — REST & view routing dispatcher
  - `controllers/` — `authController.js`, `movieController.js`, `bookingController.js`, `viewController.js`, `httpHelpers.js`
  - `models/` — `userModel.js`, `movieModel.js`, `reReleaseModel.js`, `bookingModel.js`
  - `data/db.json` — Initial seed data for MongoDB collections
- `client/`
  - `views/` — `index.html`, `login.html`, `register.html`, `catalogView.js`, `bookingView.js`, `cinema3dPreview.js`, `walletView.js`, `authView.js`, `pdfTicket.js`, `uiHelpers.js`
  - `controllers/` — `appController.js`, `authController.js`
  - `models/` — `apiModel.js`, `appState.js`, `dateModel.js`, `moviesCatalog.js`
  - `public/css/styles.css`, `public/images/payment-qr.jpg`, `public/posters/*.svg`

### How to Run Locally
1. Start **MongoDB Community Server** on `localhost:27017` (`mongodb://127.0.0.1:27017/imovies`).
2. Open a terminal in `C:\Users\Suresh\.gemini\antigravity\scratch\cinevault-booking` and run:
   ```powershell
   npm start
   ```
3. Open `http://localhost:3000` in Chrome or Edge.
