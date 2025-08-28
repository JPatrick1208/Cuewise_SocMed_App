# CueWise - Social Media Management Platform

CueWise is a comprehensive social media management platform built with React, TypeScript, Node.js, and SQLite. It provides tools for content creation, scheduling, brand management, team collaboration, and analytics.

## 🚀 Features

- **Content Management**: Create, edit, and manage social media posts
- **Multi-Platform Scheduling**: Schedule posts across Instagram, Facebook, TikTok, and Twitter
- **Brand Management**: Organize multiple brands with custom branding guidelines
- **Team Collaboration**: Role-based permissions (Creator, Editor, Approver, Admin)
- **Approval Workflows**: Review and approve content before publishing
- **Analytics Dashboard**: Track performance metrics and engagement
- **AI-Powered Suggestions**: Get content recommendations and improvements
- **Calendar View**: Visual scheduling and content planning
- **Media Management**: Upload and manage images, videos, and other assets

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **TailwindCSS** for styling
- **Radix UI** for accessible components
- **Tanstack Query** for data fetching
- **Wouter** for routing
- **Framer Motion** for animations

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **SQLite** with Drizzle ORM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Multer** for file uploads

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Git

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/CueWise/socmed-app.git
   cd socmed-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   # Database Configuration
   DATABASE_URL="file:dev.db"
   
   # Development Environment
   NODE_ENV=development
   PORT=3000
   
   # Authentication secrets
   JWT_SECRET=your-jwt-secret-here-make-it-very-long-and-random-for-security
   SESSION_SECRET=your-session-secret-here-make-it-long-and-random
   
   # Replit-specific variables (required for local development)
   REPLIT_DOMAINS="localhost:3000"
   REPL_ID="local-development"
   ```

4. **Set up the database**
   ```bash
   npm run db:setup
   ```

5. **Create a test user** (optional)
   ```bash
   npm run create-test-user
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to `http://localhost:3000`

## 📚 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run db:push` - Push database schema changes
- `npm run check` - Type check the codebase

## 🏗️ Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page components
│   │   └── lib/            # Utility functions
├── server/                 # Backend Express server
│   ├── auth.ts             # Authentication logic
│   ├── db.ts               # Database configuration
│   ├── routes.ts           # API routes
│   └── services/           # Business logic services
├── shared/                 # Shared types and schemas
├── public/                 # Static assets
└── migrations/             # Database migrations
```

## 🔐 Authentication

The application supports multiple authentication methods:

- **Email/Password**: Standard user registration and login
- **Development Mode**: Quick login for development (`dev@cuewise.com`)
- **JWT Tokens**: Secure session management

Default test user:
- Email: `test@cuewise.com`
- Password: `testpassword123`

## 📊 Database Schema

The application uses SQLite with the following main entities:

- **Users**: User accounts and authentication
- **Brands**: Brand information and guidelines
- **Posts**: Social media content and metadata
- **Comments**: Post feedback and discussions
- **Approvals**: Content approval workflow
- **Skills**: User skills and expertise levels

## 🚀 Deployment

### Production Build

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Set production environment variables**
   ```env
   NODE_ENV=production
   DATABASE_URL=your-production-database-url
   JWT_SECRET=your-strong-production-secret
   ```

3. **Start the production server**
   ```bash
   npm start
   ```

### Docker Deployment (Optional)

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 API Documentation

### Authentication Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/user` - Get current user

### Content Management

- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Brand Management

- `GET /api/brands` - Get all brands
- `POST /api/brands` - Create new brand
- `PUT /api/brands/:id` - Update brand

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure SQLite file path is correct
   - Run `npm run db:setup` to initialize database

2. **Authentication Issues**
   - Check JWT_SECRET in environment variables
   - Clear browser cookies and try again

3. **Port Already in Use**
   - Kill existing Node processes: `pkill node`
   - Or change PORT in .env file

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Frontend Development**: React, TypeScript, TailwindCSS
- **Backend Development**: Node.js, Express, SQLite
- **Database Design**: Drizzle ORM, SQLite
- **DevOps**: Vite, Docker, CI/CD

## 🙏 Acknowledgments

- [Radix UI](https://www.radix-ui.com/) for accessible components
- [TailwindCSS](https://tailwindcss.com/) for utility-first CSS
- [Drizzle ORM](https://orm.drizzle.team/) for type-safe database operations
- [Tanstack Query](https://tanstack.com/query) for data fetching

---

**Made with ❤️ by the CueWise team**
