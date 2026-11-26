![Greenhouse Mental Health Logo](docs/images/Greenhouse_Logo.png)

# 🌿 Greenhouse for Mental Health Development – Information Technology

This repository serves as the central hub for the Information Technology (IT) infrastructure supporting Greenhouse for Mental Health Development. It encompasses the management, maintenance, and evolution of digital systems crucial for our administrative and outreach operations, specifically focusing on public-facing services.

---

## 📌 Purpose

This repository comprehensively documents and supports the IT systems enabling:
- Public-facing website and digital outreach initiatives (greenhousemd.org)
- Online scheduling and appointment management for public services
- Internal collaboration tools (email, secure messaging, file sharing)
- Robust data privacy and security protocols for public interactions

---

## 🧠 Core Principles

Our technological approach is guided by the following principles:
- **User-Centricity**: Implement systems that minimize friction and enhance the user experience for all public-facing services.
- **Security**: Uphold the highest standards of data integrity and protection for all public interactions.
- **Accessibility**: Ensure all digital experiences are intuitive, inclusive, and universally accessible.
- **Continuous Improvement**: Foster an environment of ongoing technological advancement to meet evolving organizational and public needs.

---

## 🛠️ Technology Stack Overview

Our current technology stack is designed to provide a robust and scalable foundation for our digital operations:

| Layer              | Key Technologies                     | Description                                                              |
|--------------------|--------------------------------------|--------------------------------------------------------------------------|
| Frontend           | Wix, JavaScript, HTML/CSS            | User interface and client-side interactivity.                            |
| Backend            | Wix Velo, Node.js (for custom logic) | Server-side logic, data processing, and API integrations.                |
| Database           | Wix Data Collections, Firebase       | Secure and scalable data storage for application and user data.          |
| Communication      | Twilio, Google Workspace, Social Chat| Platforms for secure public and internal communications.                 |
| Security & Auth    | OAuth 2.0, HTTPS, 2FA                | Protocols and mechanisms for secure access and data transmission.        |
| Analytics          | Google Analytics, Wix Visitor Insights| Tools for monitoring website performance and user engagement.            |

---

## ✨ Platform Capabilities

Our platform is built with professional-grade tools designed for modern mental health service websites, ensuring secure, accessible, and patient-friendly web solutions. We remove technical complexity while ensuring compliance and high standards.

### Key Features & Components

Our comprehensive suite of features includes:

#### Practice Management Components
-   **Appointment Booking** - Secure, compliant scheduling system.
-   **Provider Directory** - Professional staff listings with credentials.
-   **Services Catalog** - Treatment options and therapy modalities.
-   **Insurance Verification** - Real-time insurance eligibility checking.
-   **Contact Forms** - Secure intake and contact forms.
-   **Testimonials** - Patient success stories (anonymized).

#### Security & Compliance
Our platform is built with security and compliance from the ground up, offering:
-   **Data Encryption**: AES-256 encryption at rest and in transit.
-   **Access Controls**: Role-based permissions and authentication.
-   **Audit Logging**: Comprehensive activity tracking.
-   **Data Backup**: Automated, encrypted backups.
-   **Incident Response**: Built-in breach detection and reporting.
-   **Consent Management**: Patient consent and privacy controls.
-   **Secure Messaging**: Encrypted patient communication.

#### Therapeutic Design System
Our UI components are designed with mental health contexts in mind, featuring:
-   **Calming Themes** - Anxiety-reducing color palettes and layouts.
-   **Accessible Navigation** - Screen reader optimized navigation.
-   **Crisis Resources** - Emergency contact and resource components.
-   **Progress Trackers** - Patient journey visualization tools.
-   **Wellness Content** - Mental health education components.

#### Accessibility Standards
We adhere to WCAG 2.1 AA compliance by default, ensuring:
-   **Color Contrast**: Minimum 4.5:1 ratio for all text.
-   **Keyboard Navigation**: Full keyboard accessibility.
-   **Screen Reader Support**: Semantic HTML and ARIA labels.
-   **Focus Management**: Clear focus indicators and logical order.
-   **Responsive Design**: Works across all devices and orientations.
-   **Timeout Management**: Accessibility-friendly session handling.
-   **Mental Health Specific Considerations**: Includes calming animations (with reduced motion options), clear language, quick emergency access, and privacy controls.

#### Analytics & Insights
We provide privacy-compliant analytics and built-in practice insights:
-   **Privacy-Compliant Analytics**: Anonymous user flows, accessibility usage patterns, site speed and reliability monitoring (with anonymized IPs, respect for Do Not Track, and no third-party sharing).
-   **Built-in Practice Insights**: Track appointment conversion rates, accessibility usage, device preferences, anonymous search patterns, and page performance (Core Web Vitals).

---

## 🌐 Standalone Website

The site can run without Wix using only Node.js and Express:

```bash
npm install
npm run build        # generates public/ static assets and compiles js/*.ts -> public/js/*.js
npm start            # http://localhost:8080 (override with PORT)
npm run test:server  # server, API and loader tests
```

-   `app.js` is the entry point. Pages are rendered server-side by `server/views/` from the build-generated JSON in `public/endpoints/` (copied from `docs/endpoints/` by `npm run build`), and each route (`/books`, `/news`, `/schedule`, `/models`, `/genetic`, ...) is linked from the shared navigation.
-   Client applications are authored as TypeScript ES modules in `js/` and compiled to `public/js/` by `npm run build`. Pages load `/js/greenhouse.js` as a native ES module (`<script type="module">`), which imports route modules directly without global `window` loaders.
-   `/_functions/*` provides an in-memory replacement for the Wix Velo backend used by the books, news and scheduler apps. Appointment data is not persisted between restarts.

---

## 🚀 Getting Started

To contribute to or manage the IT infrastructure, please follow these guidelines:

1.  **Access Permissions**: Obtain necessary system access credentials from the IT Administration team.
2.  **Local Development Environment Setup** (if applicable):
    *   Clone the repository: `git clone [repository_url]`
    *   Install dependencies: `npm install` (or equivalent for specific projects)
    *   Start development server: `npm run dev` (or equivalent)
3.  **Wix Velo Development**: Utilize the integrated development environment within Wix for scripting and database management tasks.
4.  **Documentation**: Refer to the `/docs` directory for comprehensive API references, system architecture diagrams, and operational workflows.

---

## ⚙️ Development & Operational Practices

To ensure efficient development, robust operations, and high-quality digital services, we adhere to and manage the following practices and assets:

-   **Code Style Guides**: We maintain comprehensive code style guides to ensure consistency and readability across our codebase.
-   **Browser Testing Tools**: Integrated browser testing tools are utilized for thorough quality assurance across various web environments.
-   **Content Strategy**: A well-defined content strategy is developed and documented to guide the creation and management of all digital content.
-   **Microservices Architecture**: Our website's microservices architecture is meticulously documented to facilitate understanding and maintenance.
-   **Custom CSS**: Custom CSS is managed and stored for consistent and tailored styling across our platforms.

-   **Open Graph Tags**: We manage Open Graph tags to optimize content presentation and sharing on social media platforms.
-   **Favicon Management**: Favicon files are hosted and managed to ensure consistent brand representation across browser tabs and bookmarks.
-   **DevOps Practices**: We share and implement best practices and tools for DevOps to streamline development, deployment, and operations.
-   **Static Content Hosting**: Static content, such as PDFs and images, is efficiently hosted to ensure fast and reliable delivery.
-   **Resource Links**: A curated list of useful resources is maintained for developers to support ongoing learning and problem-solving.
-   **Custom Scripts**: Custom scripts are stored and utilized for automation of various development and operational tasks.

---

## 🧩 Contribution Guidelines

To ensure code quality and maintainability, all contributions must adhere to the following:

-   Utilize feature-specific branches and submit Pull Requests for peer review.
-   Strictly follow established naming conventions and code style guides.
-   Document all modifications and enhancements within the `/CHANGELOG.md` file.

---

## 📞 Support & Contact

For technical assistance or inquiries, please contact:

-   **IT Lead**: Tamaro (cito@greenhousemd.org)
-   **Office Manager**: Niel (officemanager@greenhousemd.org)
-   **Clinic Director**: Dr. Ayodele Green (admin@greenhousemd.org)
