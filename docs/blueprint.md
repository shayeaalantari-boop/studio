# **App Name**: Aqar Water Management System

## Core Features:

- Desktop App (Electron): Comprehensive desktop application for administrators, built with Electron, featuring user, meter, and invoice management, reporting, and settings customization. Login: username admin, password moh0834moh. Password must be changed on first login.  SQLite DB included
- Mobile App (Admin): Android app for managers mirroring desktop functionality, enabling user management, report viewing, and mobile notifications. Utilizes a shared API.
- Mobile App (Field Worker): Android application for field workers to input meter readings manually or via QR, temporarily storing data offline. Restrictions for uploading are in place that enforces pictures for each meter reading.
- Automated Notifications: Automated sending of invoices and payment reminders via SMS (Yemen Mobile CDMA) and WhatsApp API, supporting broadcast or individual messages.
- Reporting Module: Generates monthly, quarterly, semi-annual, and annual reports on income, arrears, and consumption trends. Custom period reports supported.
- Access Control: Role-based access control restricting field worker activities via profile settings
- Anomaly Detection Tool: Utilize AI to analyze meter reading data and flag potentially incorrect meter readings for closer inspection

## Style Guidelines:

- Primary color: Strong blue (#29ABE2) to reflect water and reliability, contrasting against the light background.
- Background color: Very light cyan (#E0F7FA) for a clean and unobtrusive backdrop.
- Accent color: Analogous green (#90EE90) for positive actions such as successful data entry or report generation.
- Body and headline font: 'PT Sans' for its modern, yet accessible, neutral aesthetic suitable for Arabic text, for both body and headers.
- Use simple, flat icons that are intuitive and match the overall clean design.
- Ensure a right-to-left layout to accommodate Arabic text, maintaining a structured and professional design across all applications.
- Incorporate subtle, non-intrusive animations for feedback, like a gentle pulse on successful data sync or report loading.