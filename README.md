# C. Abdul Hakeem College of Engineering and Technology (CAHCET) — Official Website

A complete, responsive, multi-page college website built exclusively with **HTML5, CSS3, and Vanilla JavaScript** (no frameworks or external JS libraries) in a **Navy Blue, Crisp White, and Royal Gold** institutional design theme.

---

## Features Implemented

- **Premium Responsive UI:** Navy blue (`#0a1f44`), crisp white (`#ffffff`), and royal gold (`#d4af37`) palette with smooth scroll reveal animations, hover transitions, and mobile/tablet/desktop breakpoints.
- **Navigation & Dropdowns:** Multi-level interactive navigation menu connecting all 18 HTML pages, including dropdown menus for About Us, Departments, Academics, and Admissions.
- **6 Dedicated Department Pages:** Separate pages for CSE, AI & DS, ECE, EEE, Mechanical, and Civil Engineering featuring department introductions, HOD profiles, faculty tables, courses, laboratories, and department activities.
- **Dark / Light Mode Toggle:** Persisted theme preference via `localStorage`.
- **Global Site Search Modal:** Real-time keyword search across all pages and departments.
- **Hero Image Slider & Announcement Popup:** Auto-playing hero banner carousel with manual controls + session-aware announcement modal.
- **Interactive Filtering & Modals:** Faculty department filter & live search, Events category filter & pass reservation, Photo Gallery lightbox modal, and Video Gallery preview modal.
- **Client-Side Form Validation (`js/validation.js`):** Live validation for Contact Us, Online Admission Application, Student Registration, and Student Login forms.
- **Student Login & Dashboard Demo (`login.html`):** Interactive login with demo credentials (`21CAHCET042` / `hakeem@2026`) unlocking a simulated Student ERP Dashboard showing attendance, CGPA, subject bars, and daily timetable.

---

## Project Folder Structure

```text
college-website/
│
├── index.html          # Home page (hero slider, vision/mission, courses, placements, testimonials)
├── about.html          # College history, MMES management, chairman & principal messages, achievements
├── departments.html    # Departments overview & intake comparison table
├── dept-cse.html       # Computer Science and Engineering department page
├── dept-aids.html      # Artificial Intelligence and Data Science department page
├── dept-ece.html       # Electronics and Communication Engineering department page
├── dept-eee.html       # Electrical and Electronics Engineering department page
├── dept-mech.html      # Mechanical Engineering department page
├── dept-civil.html     # Civil Engineering department page
├── academics.html      # UG/PG courses, Academic Calendar, Syllabus, Exam details
├── admissions.html     # Eligibility, Fees, Application Form, Student Registration Form
├── faculty.html        # Filterable & searchable Faculty Profile Cards
├── facilities.html     # Library, Labs, Hostel, Transport, Sports, Cafeteria, Auditorium, Wi-Fi
├── placements.html     # Placement stats, animated counters, trend chart, recruiters, achievements
├── events.html         # Symposium, workshops, cultural & sports events with filter
├── gallery.html        # Photo Gallery (with lightbox) & Video Gallery
├── contact.html        # Address, phone, email, Google Maps embed & validated Contact Form
├── login.html          # Student Login page & interactive Student Dashboard demo
│
├── css/
│   ├── style.css       # Core design system, components, dark mode & animations
│   └── responsive.css  # Tablet & mobile breakpoints and responsive menu drawer
│
├── js/
│   ├── script.js       # Slider, theme toggle, search, modals, filters, tabs, dashboard
│   └── validation.js   # Form validation for Contact, Admissions, Registration & Login
│
├── images/
│   ├── logo.png
│   ├── banner.jpg
│   ├── campus.jpg
│   ├── faculty/        # Chairman, Principal & Faculty images
│   └── gallery/        # Campus, Library, Symposium, Labs & Sports images
│
└── README.md
```

---

## How to Run the Website Using VS Code & Live Server

1. **Open VS Code:** Launch Visual Studio Code on your computer.
2. **Open the Project Folder:** Click **File → Open Folder...** and select the `college-website` folder.
3. **Install Live Server Extension (if not installed):**
   - Click the **Extensions** icon in the left sidebar (`Ctrl + Shift + X`).
   - Search for **Live Server** (by *Ritwick Dey*) and click **Install**.
4. **Launch the Website:**
   - Open `index.html` in the editor.
   - Click **Go Live** in the bottom-right VS Code status bar (or right-click `index.html` → **Open with Live Server**).
5. **View in Browser:** Your default browser will open `http://127.0.0.1:5500/index.html` automatically with hot reload enabled.

---

## Demo Student Login Credentials

- **Page:** `login.html`
- **Username:** `21CAHCET042`
- **Password:** `hakeem@2026`
- *(Or click the **"Use Demo Credentials"** button on the login card.)*
