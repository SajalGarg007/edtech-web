# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
---
## 🎨 Step-by-Step Frontend Build Instructions

### Phase 1: Project Setup

#### Step 1.1: Create React Project
- Navigate to project root directory (separate from backend)
- Run command to create React app (using Vite or Create React App)
- Install dependencies

#### Step 1.2: Install Additional Dependencies
- Install React Router for navigation
- Install Axios for HTTP requests
- Install a CSS framework (Tailwind CSS or Material-UI)
- Install form handling library (React Hook Form)
- Install date handling library (date-fns or moment.js)

#### Step 1.3: Configure Environment Variables
- Create `.env` file
- Add `REACT_APP_API_BASE_URL=http://localhost:8080/api`
- Add `.env` to `.gitignore`

### Phase 2: Project Structure

#### Step 2.1: Create Folder Structure
- Create `src/components` folder
- Create `src/pages` folder
- Create `src/services` folder (for API calls)
- Create `src/utils` folder (for utilities)
- Create `src/context` folder (for React Context if needed)
- Create `src/hooks` folder (for custom hooks)

#### Step 2.2: Create API Service Layer
- Create `api.js` or `api.ts` file
  - Configure Axios instance with base URL: `http://localhost:8080/api`
  - Add request interceptor to attach JWT token from localStorage
  - Add response interceptor for error handling (401 → redirect to login)
  - Create API methods for all endpoints:
    - `auth.signup(data)` - POST /api/auth/signup
    - `auth.login(data)` - POST /api/auth/login
    - `auth.getCurrentUser()` - GET /api/auth/me
    - `courses.create(data)` - POST /api/courses
    - `courses.getMine()` - GET /api/courses/mine
    - `courses.getById(id)` - GET /api/courses/{id}
    - `courses.update(id, data)` - PUT /api/courses/{id}
    - `courses.delete(id)` - DELETE /api/courses/{id}
    - `courses.publish(id)` - POST /api/courses/{id}/publish
    - `courses.unpublish(id)` - POST /api/courses/{id}/unpublish
    - `courses.search(params)` - GET /api/courses/search

### Phase 3: Authentication Pages

#### Step 3.1: Create Login Page
- Create `Login.jsx` component
  - Form with email and password fields
  - Submit handler calls `auth.login(data)`
  - Store JWT token in localStorage
  - Store user data in context/state
  - Redirect based on userType:
    - PROVIDER → provider dashboard
    - LEARNER → search page

#### Step 3.2: Create Signup Page
- Create `Signup.jsx` component
  - Form with email, password, name, and **userType** fields
  - userType field: Radio buttons or dropdown with "PROVIDER" and "LEARNER" options
  - Submit handler calls `auth.signup(data)`
  - Store JWT token in localStorage
  - Store user data in context/state
  - Redirect based on userType:
    - PROVIDER → provider dashboard
    - LEARNER → search page

#### Step 3.3: Create Auth Context
- Create `AuthContext.jsx` to manage authentication state
  - Store: user, token, isAuthenticated
  - Methods: login, signup, logout, getCurrentUser
  - Provide auth state and methods to all components
  - Check token on app load and restore session

### Phase 4: Provider Dashboard

#### Step 4.1: Create Provider Dashboard Page
- Create `ProviderDashboard.jsx` component
  - **Protected Route**: Only accessible if user is authenticated and userType is PROVIDER
  - Display list of provider's courses (call `courses.getMine()`)
  - Add "Create New Course" button
  - Show course status (published/unpublished)
  - Add edit/delete buttons for each course
  - Add publish/unpublish toggle buttons

#### Step 4.2: Create Course Form Component
- Create `CourseForm.jsx` component
  - Form with all course fields (matching CourseDTO structure)
  - Handle both create and edit modes
  - Validation for required fields:
    - title (required, max 200 chars)
    - category (required, enum)
    - mode (required, enum)
    - startDate (required)
    - address and pinCode (required if mode is IN_PERSON)
    - priceAmount (required if isFree is false)
  - Conditional fields (address/pin code only for in-person)
  - Submit handler:
    - Create: `courses.create(data)`
    - Update: `courses.update(id, data)`
  - Redirect to dashboard on success

#### Step 4.3: Create Course List Component
- Create `CourseList.jsx` component
  - Display courses in cards or table
  - Show course details (title, category, dates, status)
  - Add publish/unpublish toggle (call `courses.publish(id)` or `courses.unpublish(id)`)
  - Add edit and delete actions
  - Show confirmation dialog before delete

### Phase 5: Learner Search Pages

#### Step 5.1: Create Search Page
- Create `SearchPage.jsx` component
  - PIN code search input (required)
  - Filter sidebar/bar with:
    - Category dropdown (CourseCategory enum values)
    - Mode toggle (Online/In-Person)
    - Price filter (Free/Paid - boolean)
    - Date range picker (startFrom, startTo)
  - Display search results with pagination
  - Call `courses.search(params)` with query parameters:
    - pinCode (required)
    - category, mode, isFree, startFrom, startTo (optional)
    - page, size, sortBy, sortDir (pagination)
  - Handle pagination controls
  - Show loading state
  - Show empty state if no results

#### Step 5.2: Create Course Card Component
- Create `CourseCard.jsx` component
  - Display course summary (title, category, dates, price, location)
  - Clickable to view details (navigate to course detail page)
  - Show "Free" badge if course is free
  - Show mode badge (Online/In-Person)
  - Show location (address, pinCode) for in-person courses

#### Step 5.3: Create Course Detail Page
- Create `CourseDetailPage.jsx` component
  - **Public Route**: No authentication required
  - Display full course information
  - Show all course fields from CourseDTO
  - Display schedule, address (if in-person), price
  - Show capacity if available
  - **Note:** Currently, there's no public endpoint for course details. You may need to use the search endpoint or implement a public endpoint on the backend.

### Phase 6: Routing & Navigation

#### Step 6.1: Set Up React Router
- Create `App.jsx` with routes:
  - `/` - Home/Search page (public)
  - `/login` - Login page (public, redirect if authenticated)
  - `/signup` - Signup page (public, redirect if authenticated)
  - `/dashboard` - Provider dashboard (protected, requires PROVIDER)
  - `/courses/new` - Create course (protected, requires PROVIDER)
  - `/courses/:id/edit` - Edit course (protected, requires PROVIDER)
  - `/courses/search` - Search courses (public)

#### Step 6.2: Create Protected Route Component
- Create `ProtectedRoute.jsx` component
  - Check if user is authenticated
  - Check if user has required userType (for PROVIDER routes)
  - Redirect to login if not authenticated
  - Redirect to appropriate page if wrong userType
  - Render children if authenticated and authorized

#### Step 6.3: Create Navigation Component
- Create `Navbar.jsx` component
  - Show "Search Courses" link (public)
  - Show "Login" / "Signup" links (if not logged in)
  - Show "Dashboard" link (if logged in as PROVIDER)
  - Show "Logout" button (if logged in)
  - Display user name/email

### Phase 7: Styling & UI

#### Step 7.1: Apply CSS Framework
- Configure Tailwind CSS or Material-UI theme
- Create consistent color scheme
- Define typography styles

#### Step 7.2: Style Components
- Style all pages and components
- Ensure responsive design (mobile-friendly)
- Add loading states
- Add error messages
- Add success notifications

#### Step 7.3: Add Icons
- Install icon library (React Icons or Material Icons)
- Add icons to buttons and navigation

### Phase 8: State Management

#### Step 8.1: Implement State Management
- Use React Context for global state (auth, user)
- Use local state for component-specific data
- Use React Query or SWR for server state (optional, recommended)

#### Step 8.2: Handle Loading & Error States
- Add loading spinners
- Display error messages
- Handle network errors gracefully
- Handle 401 errors (token expired) → redirect to login

### Phase 9: Testing & Integration

#### Step 9.1: Test Authentication Flow
- Test signup flow (with userType selection)
- Test login flow
- Test logout flow
- Test token persistence
- Test session restoration on page reload

#### Step 9.2: Test Provider Flow
- Test creating a course (as PROVIDER)
- Test viewing course list
- Test editing a course
- Test deleting a course
- Test publish/unpublish
- Test that LEARNER users cannot access provider routes

#### Step 9.3: Test Learner Flow
- Test searching by PIN code
- Test filtering results
- Test pagination
- Test that search works without authentication

#### Step 9.4: Test Integration
- Ensure frontend connects to backend API
- Test CORS configuration
- Test error handling
- Test edge cases
- Test with different userTypes

### Phase 10: Final Polish

#### Step 10.1: Add Form Validation
- Validate all forms on frontend
- Show helpful error messages
- Prevent invalid submissions
- Match backend validation rules

#### Step 10.2: Optimize Performance
- Add loading states
- Implement pagination properly
- Optimize re-renders
- Add debouncing for search input

#### Step 10.3: Add User Feedback
- Add success messages (toasts/notifications)
- Add confirmation dialogs for delete actions
- Improve error messages
- Show validation errors inline