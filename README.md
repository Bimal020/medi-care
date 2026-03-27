# MedConnect - Doctor Appointment Booking System

MedConnect is a comprehensive, production-ready Full-Stack Doctor Appointment Booking System designed as a professional Final Year Project. It facilitates seamless interaction between patients, doctors, and administrators.

## 🚀 Features

### **1. Authentication & Security**
- **JWT-based Authentication**: Secure sessions using HTTP-only cookies.
- **Role-Based Access Control (RBAC)**: Distinct permissions for `PATIENT`, `DOCTOR`, and `ADMIN`.
- **Middleware Protection**: Guaranteed security for dashboards and private API routes.

### **2. Doctor Discovery**
- **Advanced Search**: Find doctors by name, hospital, or specialty.
- **Filtering**: Sort by consultation fees and experience.
- **Profile Management**: Detailed doctor biographies and hospital information.

### **3. Appointment Lifecycle**
- **Dynamic Slot Booking**: Real-time availability calculation.
- **Conflict Prevention**: Double-booking protection at both UI and API levels.
- **Status Tracking**: Complete lifecycle from `PENDING` to `APPROVED`, `COMPLETED`, or `CANCELLED`.

### **4. Dashboard & Analytics**
- **Tailored Dashboards**: Role-specific views with relevant quick actions.
- **Data Visualization**: Integrated charts for tracking health activity and patient requests.
- **Notification Engine**: In-app alerts for all major appointment events.

## 🛠️ Tech Stack
- **Frontend**: Next.js 13+ (App Router), React, TailwindCSS.
- **Backend**: Next.js API Routes.
- **Database**: PostgreSQL with Prisma ORM.
- **Auth**: JWT (jose), BcryptJS.

## 🏁 Getting Started

### **1. Clone the repository**
```bash
git clone <repository-url>
cd medconnect
```

### **2. Install Dependencies**
```bash
npm install
```

### **3. Environment Setup**
Create a `.env` file in the root directory:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/medconnect?schema=public"
JWT_SECRET="your_32_character_secret_key_here"
```

### **4. Database Migration & Setup**
```bash
npx prisma migrate dev --name init
npx prisma generate
```

### **5. Seed Data (Optional)**
```bash
node prisma/seed.js
```

### **6. Run the Application**
```bash
npm run dev
```

Visit `http://localhost:3000` to start exploring.

---
**MedConnect** | *A Final Year Project Submission*
