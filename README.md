# BarangayKonek

> A barangay service system for document requests, complaints, announcements, and health records.

*Object-Oriented Programming Final Project*

---

## Table of Contents

1. [Project Title](#1-project-title)
2. [Project Description](#2-project-description)
3. [Problem Being Addressed](#3-problem-being-addressed)
4. [Project Objectives](#4-project-objectives)
5. [Target Users](#5-target-users)
6. [Main Features](#6-main-features)
7. [Technologies Used](#7-technologies-used)
8. [Team Members and Roles](#8-team-members-and-roles)
9. [OOP Concepts Demonstrated](#9-oop-concepts-demonstrated)
10. [Instructions for Running the Program](#10-instructions-for-running-the-program)
11. [Sample Screenshots](#11-sample-screenshots)
12. [Known Limitations](#12-known-limitations)
13. [Future Improvements](#13-future-improvements)
14. [Project Contributors](#14-project-contributors)

---

## 1. Project Title

**BarangayKonek**

[Back to top](#table-of-contents)

---

## 2. Project Description

BarangayKonek is a barangay service system where residents can request documents, file complaints, read announcements, and manage their health records. Barangay staff and admins manage these requests and post announcements.

The project has two parts that live in one repository:

- A web interface (HTML, CSS, JavaScript) that residents, admins, and the Super Admin use in the browser. Each barangay has its own data.
- A Java backend: a Java web server (`BarangayKonekServer`) that serves the web pages and saves shared data, and a Java console application (`BarangayKonek`) that demonstrates the Object-Oriented Programming concepts using Resident and Staff accounts.

[Back to top](#table-of-contents)

---

## 3. Problem Being Addressed

In many barangays, getting clearances and certificates, filing complaints, and spreading announcements are still done manually. Residents have to go to the barangay hall, the process is slow, and there is no clear way to track the status of a request or complaint. It is also hard for the barangay to organize and record all of this.

[Back to top](#table-of-contents)

---

## 4. Project Objectives

**General objective**

Build a system that makes barangay services faster and easier for residents and officials.

**Specific objectives**

- Let residents request documents online and track their status.
- Let residents file complaints and read the barangay's replies.
- Provide announcements, a list of officials, and information about the barangay.
- Provide an admin side to manage requests, complaints, announcements, and officials.
- Keep each barangay's data separate from the others.
- Demonstrate OOP concepts (encapsulation, inheritance, polymorphism, abstraction) and error handling in Java.

[Back to top](#table-of-contents)

---

## 5. Target Users

| User | What They Do |
|------|--------------|
| Residents | Request documents, file complaints, read announcements, and view and update their health records |
| Barangay staff / admins | Review document requests and complaints, post announcements, manage officials, and manage resident health records |
| Super Admin (web only) | Approves or rejects admin requests and removes admins whose term has ended |

[Back to top](#table-of-contents)

---

## 6. Main Features

| Part | Side | Feature | Description |
|------|------|---------|-------------|
| Web | Resident | Register, login, and account setup | Create an account with camera capture or photo upload; passwords are checked at login |
| Web | Resident | Location picker | Province, City/Municipality, and Barangay selection using PSGC data |
| Web | Resident | Dashboard | Shows health tips and barangay information |
| Web | Resident | Document request | Choose a document, purpose, Valid ID upload (max 5MB), print preference, and payment mode |
| Web | Resident | Complaints | File a complaint, track its status, and read replies |
| Web | Resident | Announcements, health records, officials, About Barangay, hotlines | View barangay information and manage immunization records |
| Web | Admin | Dashboard, document requests, complaints | Review and update statuses (Requested, Approved, Finished, Rejected) and reply to complaints |
| Web | Admin | Announcements, officials, About Barangay, hotlines | Post and manage barangay information; emergency alert button |
| Web | Super Admin | Admin approval | Approve or reject admin requests and remove admins after their term |
| Web | General | Shared data and layout | Data is shared across laptops on the same network through the Java server; layout can be Auto, Phone, or Windows/Laptop |
| Java server | Backend | BarangayKonekServer | Serves the web pages and saves shared data to `data.json` through `/api/sync` and `/api/set` |
| Java console | Resident | Log in and sign up | Account creation with validation and a 3-attempt login |
| Java console | Resident | Dashboard, document requests, complaints | Submit requests (with processing fee), file complaints, and view history |
| Java console | Resident | Health record and profile | Update height, weight, and blood type (BMI is computed), and update address and contact number |
| Java console | Staff | Requests, complaints, announcements | View all document requests and complaints, and post announcements |
| Java console | Staff | Resident health records | Find a resident by email, then view the record, add an immunization, or update vitals |
| Java console | Both | Account settings | Change email and password |

[Back to top](#table-of-contents)

---

## 7. Technologies Used

| Technology | Purpose |
|------------|---------|
| Java (JDK 14 or higher, JDK 17 recommended) | Web server, console application, and OOP implementation |
| `com.sun.net.httpserver` (built into the JDK) | HTTP server used by `BarangayKonekServer` |
| Visual Studio Code | Java development and running the program in the terminal |
| HTML5 and CSS3 | Structure and styling of the web interface |
| JavaScript (vanilla) | Interface behavior and data handling in the browser |
| `data.json` | File where the server saves shared web data |
| Browser localStorage | Local data storage in the browser |
| PSGC public API (psgc.gitlab.io/api) | List of provinces, cities/municipalities, and barangays |
| MySQL 8 / MariaDB | Database schema (`schema.sql`) |
| Node.js (optional) | Alternative server (`server.js`, `start.bat`) that does the same job as the Java server |
| Figma | User interface design |
| GitHub | Version control and collaboration |

[Back to top](#table-of-contents)

---

## 8. Team Members and Roles

| Name | Role | Task |
|------|------|------|
| Ramos, Cyrus Jhon D. | Team Leader / Java Programmer | Planning, coordination, and overall direction of the project; developed the Java program |
| Balahadia, Gian Kristoff L. | Lead Programmer | Coded the web interface (HTML, CSS, JavaScript) based on the Figma design |
| Bisa, Rhea Dianne G. | UI/UX Designer | Designed the user interface in Figma |
| Ison, Cristel Joy C. | Documentation | Project documentation, README, and written requirements |

[Back to top](#table-of-contents)

---

## 9. OOP Concepts Demonstrated

| OOP Concept | Class / Where It Is Used | Explanation |
|-------------|--------------------------|-------------|
| Encapsulation | `User`, `Resident`, `HealthRecord` | Fields are private and accessed through getters and setters. Setters validate data, for example `setEmail`, `setContactNo`, `setPassword`, `setAddress`, and `setVitals` throw a `ValidationError` for invalid input. |
| Inheritance | `Resident` and `Staff` extend `User`; `ResidentMenu` and `StaffMenu` extend `BaseMenu`; custom exceptions extend `BarangayError` | Child classes reuse the fields and methods of their parent (for example, the child constructor calls `super(...)`). |
| Polymorphism | `getRole()` and `greeting()` in `User`; `handleChoice()` in `BaseMenu` | Resident and Staff override the same methods with different behavior. At login, the program checks the object type (`instanceof`) and opens the correct menu. Overloading is shown by `displayInfo()` and `displayInfo(boolean)`. |
| Abstraction | `abstract class User`; `abstract class BaseMenu` | The abstract classes declare methods that subclasses must implement (`getRole`, `greeting`, `getTitle`, `showOptions`, `handleChoice`). |
| Composition | `Resident` | A Resident has a `HealthRecord` and lists of `DocumentRequest` and `Complaint` objects. |
| Enumeration | `RequestStatus` | Fixed values for document status: PENDING, APPROVED, READY_FOR_PICKUP, REJECTED. |
| Separation of responsibilities | `Services`, `AuthService`, `DocumentService`, `ComplaintService`, `AnnouncementService`, `UserRepository`, `DataStorage` | Business logic, account access, and data storage are kept in separate classes. |

**Error handling**

| Technique | Where It Is Used | Explanation |
|-----------|------------------|-------------|
| Custom exception classes | `ErrorHandling.java` | `BarangayError` extends `RuntimeException` and is the parent of `AuthenticationError`, `CancelledAction`, `DuplicateAccountError`, `NotFoundError`, and `ValidationError`. |
| try / catch | Menus, login, and input methods | Errors show a message (starting with "!") instead of crashing the program. |
| try / catch / finally | `Services.seedDemoData` | The finally block runs whether or not an exception occurs. |
| NumberFormatException handling | `choose()` and `askPositiveDouble()` | Invalid numbers are caught and the user is asked again. |
| Input validation | `User`, `Resident`, `HealthRecord`, and the services | Checks email format, 09XXXXXXXXX contact number, minimum password length, height/weight range, valid blood type, and complaint length. |
| Login attempt limit | `ConsoleApp.login()` | A maximum of 3 attempts, with the remaining attempts shown. |
| Cancel keyword | `ask()` | Typing "cancel" throws a `CancelledAction` and returns the user to the previous menu. |
| HTTP error responses | `BarangayKonekServer` | Returns 400 for bad requests, 403 for forbidden files, 404 for missing files, and 500 for server errors; request size is limited to 20 MB. |

**Data structures**

| Data Structure | Where It Is Used | Purpose |
|----------------|------------------|---------|
| `ArrayList<User>` | `DataStorage` | Stores all registered accounts |
| `ArrayList<Announcement>` | `DataStorage` | Stores all announcements |
| `ArrayList<DocumentRequest>` and `ArrayList<Complaint>` | `Resident` | Stores each resident's requests and complaints |
| `ArrayList<String>` | `HealthRecord` | Stores immunization records |
| Arrays (`String[]`) | `BarangayKonek` | Demo accounts and menu options |
| `enum` | `RequestStatus` | Fixed list of request statuses |
| `LinkedHashMap<String, String[]>` and `LinkedHashMap<String, Long>` | `BarangayKonekServer` | Key-value store of shared web data and the version number of each key |
| JSON key-value storage | `data.json` | Saves the shared web data so it stays after the server closes |

[Back to top](#table-of-contents)

---

## 10. Instructions for Running the Program

**Requirements:** JDK 14 or higher (JDK 17 recommended) and a browser (Chrome or Edge recommended).

### Web interface with the Java server

1. Windows: double-click `start-java.bat` in the project folder. Mac/Linux: run `start-java.sh`. These compile and run `BarangayKonekServer` from the `backend` folder.
2. An internet connection is needed for the location dropdown. Allow camera access if you want to use photo capture.
3. Click register to create an account, then complete the account setup.
4. To become an admin, choose the Admin role during account setup, then wait for the Super Admin to approve the request. Admins then log in through `admin-login.html`.
5. Shared data is saved in `data.json` in the project folder.

Optional: if you prefer Node.js, run `start.bat` (or `node server.js`) instead of step 1. It works the same way.

### Java console application

1. Open the VS Code terminal inside the `backend` folder.
2. Compile the main file:

   ```bash
   javac BarangayKonek.java
   ```

3. Run the program:

   ```bash
   java BarangayKonek
   ```

Keep all `.java` files together in the `backend` folder. The console program uses in-memory storage, so its data resets when the application closes.

**Console demo accounts**

| Role | Email | Password |
|------|-------|----------|
| Staff | admin@barangaykonek.ph | Admin12345 |
| Resident | cress@gmail.com | Password123 |

[Back to top](#table-of-contents)

---

## 11. Sample Screenshots

<p align="center">
  <img src="screenshots/uml-domain-model.png" alt="UML class diagram of the domain model: the abstract User class, its subclasses Resident and Staff, and the HealthRecord, DocumentRequest, Complaint, and RequestStatus classes." width="550">
  <br>
  <em>UML class diagram of the domain model: the abstract User class, its subclasses Resident and Staff, and the HealthRecord, DocumentRequest, Complaint, and RequestStatus classes.</em>
</p>

<p align="center">
  <img src="screenshots/uml-service-layer.png" alt="UML class diagram of the service layer: Services coordinates AuthService, DocumentService, ComplaintService, AnnouncementService, UserRepository, and DataStorage." width="700">
  <br>
  <em>UML class diagram of the service layer: Services coordinates AuthService, DocumentService, ComplaintService, AnnouncementService, UserRepository, and DataStorage.</em>
</p>

<p align="center">
  <img src="screenshots/login.png" alt="Login page where residents sign in. Barangay officials use the Admin login link." width="700">
  <br>
  <em>Login page where residents sign in. Barangay officials use the Admin login link.</em>
</p>

<p align="center">
  <img src="screenshots/register.png" alt="Registration page for creating a resident or official account." width="700">
  <br>
  <em>Registration page for creating a resident or official account.</em>
</p>

<p align="center">
  <img src="screenshots/resident-dashboard.png" alt="Resident dashboard showing the Resident Identification Card, document request and complaint counts, recent announcements, and emergency hotlines." width="700">
  <br>
  <em>Resident dashboard showing the Resident Identification Card, document request and complaint counts, recent announcements, and emergency hotlines.</em>
</p>

<p align="center">
  <img src="screenshots/health-record.png" alt="Health Records page with the tip of the day, height, weight, blood type, emergency contact, and immunization record." width="700">
  <br>
  <em>Health Records page with the tip of the day, height, weight, blood type, emergency contact, and immunization record.</em>
</p>

<p align="center">
  <img src="screenshots/announcements.png" alt="Announcements page with category filters (All, Clean-up Drive, Liga, Health, Meeting, Other) and pinned announcements." width="700">
  <br>
  <em>Announcements page with category filters (All, Clean-up Drive, Liga, Health, Meeting, Other) and pinned announcements.</em>
</p>

<p align="center">
  <img src="screenshots/our-team.png" alt="Our Team page showing the members behind BarangayKonek." width="700">
  <br>
  <em>Our Team page showing the members behind BarangayKonek.</em>
</p>

<p align="center">
  <img src="screenshots/about-barangay.png" alt="About Barangay page with barangay information, contact details, history, vision, mission, and services offered." width="700">
  <br>
  <em>About Barangay page with barangay information, contact details, history, vision, mission, and services offered.</em>
</p>

<p align="center">
  <img src="screenshots/admin-dashboard.png" alt="Admin dashboard with pending document requests, open complaints, budget, to-do list, meetings, office hours, emergency alert, and emergency hotlines." width="700">
  <br>
  <em>Admin dashboard with pending document requests, open complaints, budget, to-do list, meetings, office hours, emergency alert, and emergency hotlines.</em>
</p>

<p align="center">
  <img src="screenshots/admin-document-request.png" alt="Admin Document Request page for searching and reviewing resident requests by status." width="700">
  <br>
  <em>Admin Document Request page for searching and reviewing resident requests by status.</em>
</p>

<p align="center">
  <img src="screenshots/admin-complaints.png" alt="Admin Resident Complaints page where staff read complaints, write a reply, and update the status." width="700">
  <br>
  <em>Admin Resident Complaints page where staff read complaints, write a reply, and update the status.</em>
</p>

<p align="center">
  <img src="screenshots/super-admin.jpg" alt="Super Admin page for approving admin account requests and managing approved admins." width="700">
  <br>
  <em>Super Admin page for approving admin account requests and managing approved admins.</em>
</p>

[Back to top](#table-of-contents)

---

## 12. Known Limitations

- The web interface manages accounts and records in the browser. The Java server only stores and shares the data, so the OOP classes (`User`, `Resident`, `Staff`, etc.) are used only by the console application.
- The Java console application is in-memory, so its data resets when the program closes, and it is not connected to the web data.
- In the console application, passwords are stored as plain text in memory.
- In the console application, staff can view requests and complaints but cannot yet change their status. Staff accounts exist only as demo data (sign-up creates residents only).
- In the console application, the payment mode is not validated, and statuses (PENDING, READY_FOR_PICKUP) differ from the web statuses (Requested, Finished).
- In the web interface, passwords are checked using a simple hash in the browser, not a secure algorithm like BCrypt or Argon2.
- The Java server has no server-side authentication or role checking, so it accepts any data sent to it.
- An internet connection is required for the location dropdown.
- Barangay pictures must be added manually to `images/barangays/`.

[Back to top](#table-of-contents)

---

## 13. Future Improvements

- [ ] Move the web logic into the Java classes (`User`, `Resident`, `Staff`) so the web and console share one OOP model
- [ ] Use the MySQL database (`schema.sql`) instead of `data.json` and in-memory storage
- [ ] Secure password hashing (BCrypt or Argon2) and server-side role checking
- [ ] Let Java staff update the status of document requests and complaints
- [ ] Add a graphical user interface to the Java console program
- [ ] Use the same status names across Java and web
- [ ] Real SMS or push notifications for emergency alerts
- [ ] Real GCash payment integration
- [ ] Real file upload and storage

[Back to top](#table-of-contents)

---

## 14. Project Contributors

| Name | Role | GitHub |
|------|------|--------|
| Ramos, Cyrus Jhon D. | Team Leader / Java Programmer | [cyrusjhonramos](https://github.com/cyrusjhonramos) |
| Balahadia, Gian Kristoff L. | Lead Programmer | [lankriswift13](https://github.com/lankriswift13) |
| Bisa, Rhea Dianne G. | UI/UX Designer | [yanyan-svd](https://github.com/yanyan-svd) |
| Ison, Cristel Joy C. | Documentation | [istellers](https://github.com/istellers) |

[Back to top](#table-of-contents)

---

(c) 2026 BarangayKonek Team. All rights reserved.
Developed for the Object-Oriented Programming (OOP 101) Final Project
College of Informatics and Computing Sciences, Batangas State University - The National Engineering University
