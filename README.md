# Squill - Modern SaaS Dashboard

A beautiful, fully functional SaaS application built with Next.js 16, React, TypeScript, and Tailwind CSS. Features a stunning landing page, comprehensive authentication system, and a powerful dashboard with user management.

## Features

### Landing Page
- Modern hero section with animated gradient backgrounds
- Feature showcase with 6 key product features
- 3-tier pricing plans with clear differentiation
- Call-to-action sections encouraging user engagement
- Fully responsive design for all devices
- Dark and light theme support

### Authentication
- Email/password-based login and signup
- Secure localStorage-based session management
- Demo credentials for testing
- Protected routes with automatic redirects
- User profile information retention

### Dashboard
- **Overview Page**: Key metrics and statistics at a glance
- **Users Management**: Browse and manage all users in the system
  - Real-time search by name, email, or company
  - Sort functionality (A-Z / Z-A)
  - Client-side pagination (10 users per page)
  - Responsive table that adapts to mobile screens
- **Settings Page**: User preferences and account management
  - Profile customization
  - Theme selector (Light / Dark / System)
  - Notification preferences
  - Language selection

## Tech Stack

- **Frontend Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.1
- **UI Components**: shadcn/ui
- **Authentication**: Custom localStorage-based auth
- **Data Fetching**: JSONPlaceholder API (for demo)
- **Theme Management**: next-themes
- **Form Management**: react-hook-form
- **Toast Notifications**: Sonner
- **Icons**: Lucide React

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Landing page
│   ├── login/                  # Login page
│   ├── signup/                 # Signup page
│   └── dashboard/
│       ├── layout.tsx          # Dashboard layout with sidebar
│       ├── page.tsx            # Dashboard overview
│       ├── users/
│       │   └── page.tsx        # Users list page
│       └── settings/
│           └── page.tsx        # Settings page
├── components/
│   ├── auth/
│   │   └── login-form.tsx      # Login form component
│   ├── dashboard/
│   │   ├── sidebar.tsx         # Dashboard navigation sidebar
│   │   ├── dashboard-cards.tsx # Stats cards component
│   │   └── user-table.tsx      # Users table with search/sort
│   ├── layout/
│   │   ├── navbar.tsx          # Top navigation bar
│   │   └── footer.tsx          # Footer component
│   ├── sections/
│   │   ├── hero.tsx            # Hero section
│   │   ├── features.tsx        # Features grid
│   │   ├── pricing.tsx         # Pricing plans
│   │   └── cta.tsx             # Call-to-action section
│   └── ui/                     # shadcn/ui components
├── hooks/
│   ├── useAuth.ts              # Auth state management
│   └── useUsers.ts             # Users data fetching
├── lib/
│   ├── auth.ts                 # Auth utilities
│   ├── api.ts                  # API helper functions
│   └── utils.ts                # Utility functions
└── public/                     # Static assets

```

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

1. Clone or download the project
2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Demo Credentials
- **Email**: demo@example.com
- **Password**: password

You can use these to test the login functionality. Any email/password combination will work for signup.

### Key Pages

| Page | Route | Description |
|------|-------|-------------|
| Landing Page | `/` | Main landing page with features and pricing |
| Login | `/login` | User login |
| Signup | `/signup` | User registration |
| Dashboard | `/dashboard` | Dashboard overview with stats |
| Users | `/dashboard/users` | Users list with search and pagination |
| Settings | `/dashboard/settings` | Account and preference settings |

## Customization

### Theme Colors
Edit the CSS variables in `app/globals.css` to change the color scheme:

```css
:root {
  --accent: 280 85% 56%;  /* Primary brand color (purple) */
}

.dark {
  --accent: 280 85% 56%;  /* Dark mode accent color */
}
```

### Gradient Utilities
Custom gradients are defined in `app/globals.css`:
- `.gradient-accent` - Primary gradient
- `.gradient-accent-reverse` - Reversed gradient
- `.gradient-dark-accent` - Dark variant

### API Integration
Replace JSONPlaceholder API calls in `lib/api.ts` with your own backend API:

```typescript
// Current implementation uses JSONPlaceholder
export async function fetchUsers(): Promise<User[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/users')
  // ...
}

// Replace with your own API
// export async function fetchUsers(): Promise<User[]> {
//   const response = await fetch('/api/users')
//   // ...
// }
```

### Authentication
For production, replace the localStorage-based auth in `lib/auth.ts` with a proper backend authentication system using JWT or sessions.

## Features in Detail

### Search and Pagination
The users table includes:
- Real-time search filtering
- Client-side sorting
- Pagination with 10 items per page
- Responsive table that hides columns on mobile

### Responsive Design
- Mobile-first approach using Tailwind CSS
- Responsive grid layouts
- Touch-friendly button sizes
- Optimized for all screen sizes (375px to 1920px+)

### Accessibility
- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Focus states for interactive elements
- Color contrast compliance

## Performance

- Server-side rendering with Next.js
- Optimized images and assets
- Client-side data caching with hooks
- Efficient pagination to prevent large data loads
- Dark mode support with smooth transitions

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Future Enhancements

- Real backend API integration
- Advanced analytics and reporting
- User activity logs
- Team collaboration features
- Export data functionality
- Advanced filtering and search
- Real-time notifications
- Email verification
- Password reset flow

## Troubleshooting

### Auth Not Working
- Clear localStorage: `localStorage.clear()`
- Check that cookies are enabled
- Verify auth token is being stored

### Data Not Loading
- Check browser console for API errors
- Verify JSONPlaceholder API is accessible
- Check network tab in DevTools

### Styling Issues
- Clear `.next` cache: `rm -rf .next`
- Rebuild: `pnpm dev`
- Check Tailwind config is correct

## License

MIT License - feel free to use this project for learning and development.

## Support

For questions or issues, check the troubleshooting section above or review the component documentation in the code comments.

---

Built with care using modern web technologies. Happy coding!
