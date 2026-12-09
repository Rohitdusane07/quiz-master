PROJECT: TimeGate – Time-Based Access Window System

Act as a senior UI/UX designer and React frontend developer. Build a complete, premium-quality, modern SaaS web application frontend named TimeGate.

The project is a Time-Based Access Window System where administrators assign specific time windows to users. Users can access protected resources only within their assigned time period.

IMPORTANT: Generate ONLY the FRONTEND. Do not create a backend, Express server, MongoDB database, JWT authentication, bcrypt authentication, or API implementation. Use realistic dummy data for all frontend screens and interactions.

1. TECHNOLOGY STACK

Use:

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- Lucide React icons
- Recharts for charts
- React Context API for global UI state
- Local mock data for demonstration

Do not use TypeScript.
Do not use Tailwind CSS.
Use separate, well-organized CSS files.
Use reusable React components.

2. BRAND IDENTITY

Application name: TimeGate

Tagline: Smart Time-Based Access Control

Brand identity:

- Professional cybersecurity and enterprise SaaS platform.
- Modern, premium and trustworthy.
- Use a clean shield/clock-inspired logo.
- Consistent typography, spacing, icons and components.
- Professional desktop-first responsive design.

3. TWO THEME SYSTEM (VERY IMPORTANT)

The application must have TWO complete visual themes.

DEFAULT THEME: DARK CYBERSECURITY DASHBOARD

Make this the default theme whenever the application opens.

Dark theme design:

- Deep black and dark navy backgrounds.
- Background: #080D18 or similar.
- Sidebar: #0C1424.
- Cards: #111D30.
- Primary accent: Electric blue (#3B82F6).
- Secondary accent: Cyan (#06B6D4).
- Green for successful access.
- Red for denied and revoked access.
- Orange for upcoming and expiring access.
- Subtle glowing borders.
- Soft glassmorphism.
- Modern cybersecurity command-center appearance.
- Beautiful charts, status indicators and hover animations.

SECOND THEME: MODERN LIGHT COLORFUL SAAS DASHBOARD

Add a theme toggle button in the top navigation bar.

When clicked, switch the entire application to a light colorful SaaS theme.

Light theme design:

- Clean white background.
- Soft blue, violet and lavender surfaces.
- Colorful gradient accents.
- Light grey cards.
- Subtle shadows.
- Blue, purple, cyan and green highlights.
- Modern rounded cards.
- Clean professional typography.
- Beautiful colorful charts and status indicators.

IMPORTANT THEME BEHAVIOUR:

- Dark cybersecurity theme must be selected by default.
- Add a visible theme toggle button with Sun and Moon icons.
- Moon icon when in light mode; Sun icon when in dark mode, or an equally clear theme indicator.
- Theme switching must work across EVERY page and component.
- No page should remain in the old theme after switching.
- Use CSS variables for theme colors.
- Smooth transition between themes.
- Save the selected theme in localStorage so it remains selected after page refresh.
- Do not reload the application when switching themes.

4. APPLICATION LAYOUT

Create a professional dashboard layout.

LEFT SIDEBAR:

Include:

- TimeGate logo and application name.
- Overview
- My Access
- Access Windows
- User Management (ADMIN only)
- Access Logs
- Access History
- Notifications
- Settings
- Logout

Sidebar requirements:

- Collapsible sidebar.
- Active navigation highlighting.
- Lucide icons.
- Smooth hover effects.
- Responsive mobile navigation.
- Hide admin-only navigation for USER accounts.

TOP NAVIGATION:

Include:

- Sidebar toggle.
- Breadcrumb navigation.
- Global search field.
- Notification bell with notification count.
- Theme toggle button.
- User profile avatar.
- User name and role.
- Profile dropdown.

5. AUTHENTICATION PAGES

Create beautiful authentication pages.

A. LOGIN PAGE

- TimeGate branding.
- Email input.
- Password input with show/hide option.
- Remember me checkbox.
- Forgot password link.
- Login button.
- Link to registration page.
- Demo login buttons for USER and ADMIN.

B. REGISTRATION PAGE

- Full name.
- Email address.
- Password.
- Confirm password.
- Role selection for demo purposes.
- Terms and conditions checkbox.
- Register button.
- Link to login.

For frontend demonstration, implement simulated login and registration using dummy data and localStorage.

Use the demo accounts:
Admin:
admin@timegate.com

User:
user@timegate.com

Display a demo password on the login screen, and make the demo login buttons functional.

These are frontend demonstration accounts only, not real secure authentication.

6. USER DASHBOARD

Create a complete USER dashboard.

Header:

- Welcome back, Rohit!
- Short description: Monitor your access permissions and time windows.

STATISTICS CARDS:

1. Current Access Status.
2. Remaining Access Time.
3. Total Access Sessions.
4. Failed Access Attempts.

MAIN ACCESS STATUS CARD:

Create a visually impressive access status card.

Display:

- Current status: ACTIVE / UPCOMING / EXPIRED / REVOKED.
- Assigned start time.
- Assigned end time.
- Live countdown timer.
- Circular progress indicator.
- Access duration.
- Remaining time.

The countdown must update every second using dummy timestamps.

When the dummy access window expires, show an expired status in the demo interface.

ACCESS WINDOW TIMELINE:

Create a visual timeline with:

- Upcoming access.
- Active access.
- Expired access.
- Revoked access.

PROTECTED RESOURCE SECTION:

Show example protected resources:

- Dashboard Resources.
- Project Documents.
- Reports.
- Private Files.

Each resource should have an Access button.

Simulate access attempts:

- If the dummy current time is within the assigned window and access is active, show Access Granted.
- If outside the window, show Access Denied.
- If revoked, show Access Revoked.

RECENT ACTIVITY:

Create a table showing:

- Date and time.
- Resource name.
- Action.
- Status.
- Reason.

7. ADMIN DASHBOARD

Create a powerful ADMIN cybersecurity command-center dashboard.

Header:

- Welcome back, Admin.
- Security and access management overview.

STATISTICS CARDS:

1. Total Registered Users.
2. Currently Active Access Windows.
3. Upcoming Access Windows.
4. Expired Access Windows.
5. Revoked Permissions.
6. Failed Access Attempts.

ANALYTICS SECTION:

Create interactive Recharts visualizations:

A. Access Activity Chart:

- Granted access.
- Denied access.
- Daily activity.

B. Access Status Distribution:

- Active.
- Upcoming.
- Expired.
- Revoked.

C. Weekly Security Activity.

RECENT SECURITY ACTIVITY:

Show recent events in a timeline:

- User login.
- Access granted.
- Access denied.
- Access window created.
- Permission revoked.

Include status icons and timestamps.

8. USER MANAGEMENT PAGE

Create a complete user management interface.

Features:

- Total users.
- Search users by name or email.
- Filter by role.
- Filter by access status.
- Sort table columns.
- View user details.
- Edit user details.
- View assigned access window.
- Assign access.
- Revoke access.

User table columns:

- User ID.
- Avatar.
- Full name.
- Email.
- Role.
- Access status.
- Assigned window.
- Actions.

Use realistic dummy users.

Add pagination and empty states.

9. ACCESS WINDOW MANAGEMENT

This is one of the most important modules.

Create an attractive access window management page.

Include:

- Create Access Window button.
- Select user.
- Select access start date.
- Select access start time.
- Select access end date.
- Select access end time.
- Add description or reason.
- Save access window.

Create a professional modal form.

Also include:

- Edit access window.
- Delete access window.
- Revoke access immediately.
- View access window details.

Add validation:

- End time must be after start time.
- User must be selected.
- Required fields cannot be empty.

Display access windows in a table and calendar/timeline view.

10. ACCESS LOGS PAGE

Create a professional security audit logs page.

Display:

- User name.
- Email.
- Resource.
- Action.
- Date.
- Time.
- IP address (dummy).
- Status.
- Denial reason.

Filters:

- All activity.
- Access granted.
- Access denied.
- Revoked access.
- Date range.
- User search.

Add export CSV button with working frontend CSV export functionality.

11. ACCESS HISTORY PAGE

Create a detailed access history interface.

Show:

- User access timeline.
- Previously assigned windows.
- Access start and end.
- Access duration.
- Revocation history.
- Access attempts.

Use timeline components and expandable details.

12. NOTIFICATION CENTER

Create a notification page with dummy notifications:

- Your access window will expire soon.
- Your access has been granted.
- Your access has expired.
- Admin revoked your permission.
- A new access window has been assigned.

Include unread/read status and mark-as-read functionality.

13. SETTINGS PAGE

Include:

- Profile settings.
- Change profile picture (frontend preview).
- Update display name.
- Email information.
- Theme preferences.
- Notification preferences.
- Security information.
- Logout.

14. DUMMY DATA AND FRONTEND FUNCTIONALITY

IMPORTANT: Do not create static screenshots or non-functional UI.

Every frontend interaction should work using local dummy data.

Use React state, Context API and localStorage where appropriate.

Implement:

- Demo login.
- Demo registration.
- Role-based navigation.
- USER and ADMIN dashboard switching.
- Theme switching.
- Live countdown.
- Access status updates.
- Create access window.
- Edit access window.
- Delete access window.
- Revoke access.
- Search and filtering.
- Table sorting.
- Pagination.
- Notifications.
- Modal dialogs.
- Confirmation dialogs.
- CSV export.
- Toast notifications.
- Responsive sidebar.

All changes should update the frontend state and relevant dummy data.

Persist appropriate demonstration data in localStorage so refreshing the page does not reset every action.

IMPORTANT:
This is only a frontend simulation. Do not represent localStorage or dummy access checks as real security enforcement.

15. DESIGN DETAILS

Use:

- Lucide React icons.
- Recharts.
- Smooth transitions.
- Professional hover effects.
- Consistent button styles.
- Beautiful empty states.
- Loading skeletons where appropriate.
- Toast notifications.
- Responsive tables.
- Accessible contrast.
- Consistent border radii.

Avoid:

- Generic dashboard templates.
- Excessive gradients.
- Too many animations.
- Oversized text.
- Unnecessary 3D effects.
- Cluttered layouts.
- Dummy buttons that do nothing.

16. RESPONSIVE DESIGN

The entire application must work on:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

On mobile:

- Sidebar becomes a drawer.
- Cards stack vertically.
- Tables become responsive.
- Charts resize.
- Forms remain usable.
- Top navigation adapts to smaller screens.

17. PROJECT FOLDER STRUCTURE

Organize the React project professionally.

Suggested structure:

src/
assets/
components/
common/
layout/
dashboard/
charts/
tables/
modals/
context/
ThemeContext
AuthContext
AppDataContext
data/
mockUsers
mockAccessWindows
mockAccessLogs
mockNotifications
pages/
auth/
user/
admin/
shared/
routes/
hooks/
utils/
styles/
themes.css
global.css
components.css
App.jsx
main.jsx

public/
package.json

You may improve the structure if required.

18. FINAL OUTPUT REQUIREMENTS

Generate the COMPLETE frontend application, not just one dashboard page.

Requirements:

- All pages must be implemented.
- All routes must work.
- Both themes must work globally.
- Both USER and ADMIN experiences must work.
- All navigation links must work.
- Dummy data must be realistic.
- All major buttons must have working interactions.
- No broken imports.
- No missing components.
- No placeholder pages.
- No unnecessary backend code.

Make sure the project can run using npm install and npm run dev.

Before finishing, check all routes, theme switching, responsive behavior and frontend interactions.

The final result should look like a premium cybersecurity SaaS product that could be presented in a professional college project demonstration.

Remember: FRONTEND ONLY. Use dummy data. Do not build the backend.




# 🎯 Quiz Master

Quiz Master is a modern AI-powered quiz web application that generates dynamic quizzes based on any topic using Ollama. It provides a real-time quiz experience with a beautiful dark UI, animations, progress tracking, and AI-generated learning roadmaps.

---

## 🚀 Features

* 🧠 AI-generated quiz questions (10 MCQs per topic)
* 🎯 Real-time scoring system (out of 10)
* 📊 Performance visualization using bar charts
* 🧭 AI-generated roadmap based on score
* 🎉 Confetti animation for high scores
* 🌌 Dark technical UI with glowing and floating effects
* ⚡ Smooth animations and transitions
* 📈 Progress bar during quiz

---

## 🛠️ Tech Stack

* **Backend:** Python (Flask)
* **Frontend:** HTML, CSS, JavaScript
* **AI Engine:** Ollama (LLaMA3 model)
* **Charts:** Chart.js
* **Animations:** CSS + Canvas Confetti

---

## 📁 Project Structure

```
quiz-master/
│
├── app.py
├── templates/
│   └── index.html
├── static/
│   ├── style.css
│   └── script.js
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the project

```
git clone https://github.com/your-username/quiz-master.git
cd quiz-master
```

### 2. Install dependencies

```
pip install flask requests
```

### 3. Install and run Ollama

Download Ollama from: https://ollama.com

Then run:

```
ollama pull llama3
ollama run llama3
```

---

## 🧪 How It Works

1. Enter a topic (e.g., Python, DBMS, OS)
2. AI generates 10 MCQ questions
3. Answer questions one by one
4. Get score out of 10
5. View performance chart
6. Receive AI-generated roadmap for improvement

---

## 🎨 UI Highlights

* Glassmorphism cards
* Neon glow effects
* Smooth question transitions
* Interactive option selection
* Dynamic progress bar

---
