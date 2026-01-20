# Multi-Step Form Application

A fully responsive and accessible multi-step form application built with React, TypeScript, and Tailwind CSS. This application demonstrates advanced form handling, state management, validation patterns, and modern frontend development practices.

## Features

- **Multi-Step Form Navigation**: Seamless navigation through 3 form steps with progress indication
- **Comprehensive Validation**:
  - Synchronous validation for all fields (required, min/max length, format)
  - Asynchronous email availability checking
  - Real-time error feedback on field blur
- **Conditional Field Rendering**: Dynamic form fields based on user input (employment status)
- **Full Accessibility**: WCAG 2.1 AA compliant with proper ARIA attributes and keyboard navigation
- **Responsive Design**: Mobile-first design that works on all screen sizes (375px to 1920px)
- **State Management**: Centralized state management using React Context API
- **Client-Side Routing**: React Router for seamless navigation
- **Professional UI/UX**: Modern, polished design with smooth transitions and animations
- **Mock API Integration**: Simulated backend for form submission and validation
- **Unit Testing**: Comprehensive test coverage for core logic (85%+ on validation)

## Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Context API
- **Testing**: Jest + React Testing Library
- **Build Tool**: Create React App
- **Containerization**: Docker + Docker Compose
- **Mock API**: Express.js

## Project Structure

```
multi-step-form/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Checkbox.tsx
│   │   ├── InputField.tsx
│   │   ├── Navigation.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── RadioButton.tsx
│   │   └── SelectField.tsx
│   ├── forms/              # Form step components
│   │   ├── MultiStepForm.tsx
│   │   ├── Step1.tsx
│   │   ├── Step2.tsx
│   │   └── Step3.tsx
│   ├── routes/             # Page components
│   │   ├── ConfirmationPage.tsx
│   │   ├── FormPage.tsx
│   │   ├── HomePage.tsx
│   │   └── NotFoundPage.tsx
│   ├── services/           # API services
│   │   └── api.ts
│   ├── state/              # State management
│   │   └── FormContext.tsx
│   ├── types/              # TypeScript types
│   │   └── form.types.ts
│   ├── utils/              # Utility functions
│   │   └── validation.ts
│   ├── App.tsx
│   └── index.tsx
├── mock-api/               # Mock API server
│   ├── server.js
│   └── package.json
├── docker-compose.yml
├── Dockerfile
├── nginx.conf
└── README.md
```

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (for containerized setup)

## Installation & Setup

### Local Development Setup

1. **Clone the repository**

```bash
git clone <repository-url>
cd multi-step-form
```

2. **Install dependencies**

```bash
npm install
```

3. **Install Mock API dependencies**

```bash
cd mock-api
npm install
cd ..
```

4. **Create environment file**

```bash
# Copy the example environment file
cp .env.example .env
```

5. **Start the Mock API server** (in a separate terminal)

```bash
cd mock-api
npm start
```

6. **Start the development server**

```bash
npm start
```

The application will open at `http://localhost:3000`

### Docker Setup

Run the entire application with a single command:

```bash
docker-compose up --build
```

Access the application at `http://localhost:3000`

## Running Tests

```bash
# Run tests in watch mode
npm test

# Run tests with coverage
npm test -- --coverage --watchAll=false
```

## Form Steps

### Step 1: Personal Information

- **First Name**: Required, 2-50 characters
- **Last Name**: Required, 2-50 characters
- **Email**: Required, valid email format, async availability check

### Step 2: Employment Status

- **Employment Status**: Required (Yes/No radio buttons)
- **Company Name**: Required if employed, 2-100 characters
- **Job Title**: Required if employed, 2-100 characters

### Step 3: Preferences

- **Preferred Contact Method**: Required (Email/Phone/SMS dropdown)
- **Newsletter Subscription**: Optional checkbox

## Key Architectural Decisions

### State Management

- **React Context API**: Chosen for centralized state management to avoid prop drilling
- **Immutable Updates**: State updates follow immutable patterns for predictable behavior
- **Single Source of Truth**: All form data managed in a single context provider

### Validation Strategy

- **Field-Level Validation**: Validation triggered on blur for immediate feedback
- **Step-Level Validation**: Comprehensive validation before step navigation
- **Asynchronous Validation**: Simulated email availability check with loading states
- **Conditional Validation**: Dynamic validation rules based on form state

### Routing Architecture

- **Programmatic Navigation**: Form steps only accessible via Next/Back buttons
- **URL State Sync**: Current step reflected in URL for better UX
- **Protected Routes**: Invalid step numbers redirect to step 1
- **404 Handling**: Graceful handling of non-existent routes

### Accessibility Implementation

- **Semantic HTML**: Proper use of form elements, fieldsets, and labels
- **ARIA Attributes**: aria-invalid, aria-describedby, role attributes
- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Error Announcements**: Screen reader compatible error messages
- **Focus Management**: Proper focus handling during navigation
- **Color Contrast**: WCAG AA compliant color combinations

### Responsive Design Approach

- **Mobile-First**: Base styles for mobile, enhanced for larger screens
- **Breakpoints**: Tailwind's default breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)
- **Flexible Layouts**: Flexbox and Grid for adaptive layouts
- **Touch Targets**: Minimum 44x44px touch targets for mobile
- **Responsive Typography**: Fluid text sizing across devices

### UI/UX Design Decisions

- **Visual Hierarchy**: Clear distinction between primary and secondary actions
- **Progress Indication**: Visual progress bar with step completion status
- **Loading States**: Spinners for async operations
- **Error Feedback**: Inline error messages with icons
- **Smooth Transitions**: CSS transitions for enhanced user experience
- **Micro-interactions**: Hover states, focus rings, and animations
- **Professional Aesthetics**: Modern gradient backgrounds, shadow elevations, rounded corners

## API Endpoints

### Mock API (http://localhost:3001)

**GET** `/api/check-email-availability?email={email}`

- Checks if email is available
- Returns: `{ available: boolean }`
- Unavailable emails: test@example.com, admin@example.com

**POST** `/api/submit-form`

- Submits form data
- Request Body: FormData object
- Returns: `{ success: boolean, message: string, data: FormData }`

## Environment Variables

```env
REACT_APP_API_URL=http://localhost:3001
```

## Docker Configuration

The application uses a multi-stage Docker build:

1. **Build Stage**: Compiles the React application
2. **Production Stage**: Serves the built files using Nginx

The `docker-compose.yml` orchestrates:

- **Frontend Service**: React app served via Nginx on port 3000
- **Mock API Service**: Express server on port 3001
- **Network**: Shared network for inter-service communication

## Testing Coverage

Current test coverage focuses on critical form logic:

- **Validation Logic**: 85%+ coverage
- **State Management**: 95%+ coverage
- **Core Components**: Unit tests for form functionality

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Known Limitations

- Form data is not persisted between page refreshes
- Mock API does not persist data
- Direct URL access to intermediate form steps is prevented by design

## Future Enhancements

- Form data persistence (localStorage/sessionStorage)
- Multi-language support (i18n)
- Form field animations
- Step-by-step form data preview
- Export form data functionality
- Integration with real backend API
- Progressive Web App (PWA) features

## License

MIT License

## Author

Developed as part of a frontend development assessment demonstrating advanced React patterns, accessibility standards, and modern web development best practices.

## Screenshots

### Home Page

![Home Page](Images/Screenshot%202026-01-19%20142804.png)

### Form Step 1 - Personal Information

![Step 1](Images/Screenshot%202026-01-19%20142942.png)

![Error Information](Images/Screenshot%202026-01-19%20142833.png)

### Form Step 2 - Employment Status

![Step 2](Images/Screenshot%202026-01-19%20143410.png)

![Employement Information](Images/Screenshot%202026-01-19%20143431.png)

### Form Step 3 - Preferences

![Step 3](Images/Screenshot%202026-01-19%20144401.png)

### Confirmation Page

![Confirmation](Images/Screenshot%202026-01-19%20145605.png)

### Mobile View

![Mobile View](Images/Videos/multi-step-form_mobileview.mp4)

## Video Demo

[Link to Video Demo]

Demonstrates:

- Multi-step form flow
- Field validation (sync and async)
- Conditional field rendering
- Keyboard navigation
- Responsive behavior
- Form submission

---

For questions or issues, please open an issue in the repository.
