# Election Portal

A modern, official, and accessible Election Portal web interface for citizens and administrators. Built with React, TypeScript, Tailwind CSS, and modern web technologies.

## Features

### Public Pages
- **Home**: Hero section with election countdown, features, and statistics
- **Candidates**: Browse all candidates with search and filter functionality
- **Results**: Real-time election results with interactive charts
- **Contact**: Contact form and FAQ section

### Voter Dashboard
- **Dashboard**: Overview of voting status, participation charts, and quick actions
- **Vote Now**: Secure voting interface with candidate selection
- **Candidates**: View candidate profiles and information
- **Results**: View election results and analytics
- **Profile**: Manage personal information and settings

### Admin Dashboard
- **Overview**: System statistics, voting trends, and recent activity
- **Manage Candidates**: Add, edit, and remove candidates
- **Approve Voters**: Review and approve voter registrations
- **Monitor Results**: Real-time results monitoring with charts
- **System Logs**: View activity logs and system events
- **Settings**: Configure election settings and security preferences

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI (Radix UI primitives)
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Forms**: React Hook Form
- **Routing**: React Router DOM
- **Icons**: Lucide React

## Design System

### Color Palette
- **Primary**: Royal Blue (#1E3A8A) - Trust, professionalism
- **Secondary**: Indigo (#3B82F6) - Digital & modern touch
- **Accent**: Emerald Green (#10B981) - Approval, progress
- **Background**: Light Gray (#F9FAFB) - Neutral balance
- **Text**: Charcoal Gray (#111827) - Readability
- **Alert**: Amber (#F59E0B) - Warnings, notices
- **Error**: Red (#EF4444) - Mistakes, denials

### Typography
- **Headings**: Poppins / Inter (700, 600)
- **Body**: Open Sans / Nunito (400)
- **Buttons**: Inter / Roboto (600)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd election-portal
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Demo Credentials

### Voter
- Email: `voter@example.com`
- Password: `password`

### Admin
- Email: `admin@example.com`
- Password: `admin123`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn UI components
│   └── layout/         # Layout components (Navbar, Footer, Sidebar)
├── context/            # React Context providers
├── lib/                # Utility functions
├── pages/              # Page components
│   ├── admin/          # Admin dashboard pages
│   └── voter/          # Voter dashboard pages
└── App.tsx             # Main app component with routing
```

## Features Highlights

- ✅ Modern, responsive design
- ✅ Glassmorphism cards and smooth animations
- ✅ Interactive charts and data visualizations
- ✅ Secure authentication system
- ✅ Role-based access control
- ✅ Real-time election statistics
- ✅ Comprehensive admin management tools
- ✅ Accessible and keyboard navigation
- ✅ Mobile-first responsive design

## License

This project is licensed under the MIT License.

