# Shipment Tracking System

A modern web application for tracking shipments with real-time updates, audit logs, and role-based access control.




## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 18.0.0 or higher)
- **npm** (version 9.0.0 or higher) or **yarn** (version 1.22.0 or higher)
- **Git**

To verify your installations:
```bash
node --version
npm --version
git --version
```

## Installation

### Step 1: Clone the Repository
```bash
git clone <your-repository-url>
cd <project-folder-name>
```

### Step 2: Install Dependencies

Using npm:
```bash
npm install
```

Or using yarn:
```bash
yarn install
```



## Running the Application

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will be available at:
```
http://localhost:5173
```

You should see output similar to:
```
  VITE v5.4.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Building for Production

Create an optimized production build:
```bash
npm run build
```

This will generate a `dist/` folder with production-ready files.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```
