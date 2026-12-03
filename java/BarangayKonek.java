// MAIN APPLICATION: menus, navigation, user input, and program entry point.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

public class BarangayKonek {
    // VARIABLES + PRIMITIVE DATA TYPES: int, double, boolean and char.
    private static final Scanner INPUT = new Scanner(System.in);
    private static final int MAX_LOGIN_ATTEMPTS = 3;
    private static final double DEFAULT_LAND_AREA = 1.8;
    private static final boolean DEMO_MODE = true;
    private static final char MENU_MARKER = '>';

    // ARRAYS: fixed-size arrays hold the initial demo accounts.
    private static final String[] DEMO_EMAILS = {
        "admin@barangaykonek.ph", "cress@gmail.com"
    };
    private static final String[] DEMO_PASSWORDS = {
        "Admin12345", "Password123"
    };

    static final Services SERVICES = new Services();

    // MAIN METHOD: program entry point.
    public static void main(String[] args) {
        // Loads the file that contains all custom exception classes.
        ErrorHandling.initialize();
        System.out.println("================================================");
        System.out.println("                 BARANGAYKONEK");
        System.out.println("          Linking the Way, Serving Every Day");
        System.out.println("================================================");
        System.out.println("Demo barangay land area: " + DEFAULT_LAND_AREA + " km2");
        System.out.println("Demo mode enabled: " + DEMO_MODE + " " + MENU_MARKER);

        // Seed demo data before opening the main menu.
        SERVICES.seedDemoData(DEMO_EMAILS, DEMO_PASSWORDS);
        new ConsoleApp().run();
    }

    // Reads a non-empty string and converts the word cancel to a custom exception.
    static String ask(String prompt) {
        System.out.print(prompt + ": ");
        String value = INPUT.nextLine().trim();
        if (value.equalsIgnoreCase("cancel")) {
            throw new CancelledAction("Action cancelled.");
        }
        return value;
    }

    // Repeats input until it passes validation.
    static String askRequired(String prompt) {
        while (true) {
            try {
                String value = ask(prompt);
                if (value.isEmpty()) throw new ValidationError("This field is required.");
                return value;
            } catch (ValidationError error) {
                System.out.println("! " + error.getMessage());
            }
        }
    }

    // Displays a numbered menu and returns the selected number.
    static int choose(String title, String[] options) {
        while (true) {
            System.out.println("\n" + title);
            for (int i = 0; i < options.length; i++) {
                System.out.println("[" + (i + 1) + "] " + options[i]);
            }
            System.out.println("[0] Back / Exit");
            try {
                int choice = Integer.parseInt(ask("Choose"));
                if (choice >= 0 && choice <= options.length) return choice;
                System.out.println("! Choose a number from the menu.");
            } catch (NumberFormatException error) {
                System.out.println("! Please enter a whole number.");
            } catch (CancelledAction error) {
                return 0;
            }
        }
    }

    // Reads a positive decimal number and safely handles invalid numeric input.
    static double askPositiveDouble(String prompt) {
        while (true) {
            try {
                double value = Double.parseDouble(askRequired(prompt));
                if (value <= 0) throw new ValidationError("Enter a number greater than zero.");
                return value;
            } catch (NumberFormatException error) {
                System.out.println("! Please enter a valid number, such as 165 or 52.5.");
            } catch (ValidationError error) {
                System.out.println("! " + error.getMessage());
            }
        }
    }

    // Displays one resident's health record in a consistent format.
    static void displayHealthRecord(Resident resident) {
        HealthRecord record = resident.getHealthRecord();
        System.out.println("\n--- HEALTH RECORD: " + resident.getFullName() + " ---");
        if (record.hasVitals()) {
            System.out.println("Height: " + record.getHeightCm() + " cm");
            System.out.println("Weight: " + record.getWeightKg() + " kg");
            System.out.println("Blood type: " + record.getBloodType());
            System.out.printf("BMI: %.1f%n", record.calculateBmi());
        } else {
            System.out.println("Vital information has not been recorded.");
        }
        System.out.println("Immunizations:");
        if (record.getImmunizations().isEmpty()) {
            System.out.println("No immunization records yet.");
        } else {
            for (String vaccine : record.getImmunizations()) System.out.println("- " + vaccine);
        }
    }

    // Formats a date consistently throughout the program.
    static String formatDate(LocalDate date) {
        return date.format(DateTimeFormatter.ofPattern("MM/dd/yyyy"));
    }

    // ================================================================
    // APPLICATION SHELL: login, sign-up and role-based menu selection.
    // ================================================================
    static class ConsoleApp {
        void run() {
            boolean running = true;
            while (running) {
                int choice = choose("WELCOME", new String[]{"Log in", "Sign up"});
                try {
                    switch (choice) {
                        case 1 -> login();
                        case 2 -> signUp();
                        case 0 -> running = false;
                        default -> System.out.println("Invalid choice.");
                    }
                } catch (BarangayError error) {
                    System.out.println("! " + error.getMessage());
                }
            }
            System.out.println("Thank you for using BarangayKonek!");
        }

        // Login allows three attempts and checks the account through AuthService.
        private void login() {
            for (int attempt = 1; attempt <= MAX_LOGIN_ATTEMPTS; attempt++) {
                String email = askRequired("Email");
                String password = askRequired("Password");
                try {
                    User user = SERVICES.auth.login(email, password);
                    System.out.println(user.greeting());
                    // POLYMORPHISM: the same method call opens a menu based on object type.
                    if (user instanceof Staff) new StaffMenu((Staff) user).run();
                    else new ResidentMenu((Resident) user).run();
                    return;
                } catch (AuthenticationError error) {
                    System.out.println("! " + error.getMessage()
                        + " Attempts remaining: " + (MAX_LOGIN_ATTEMPTS - attempt));
                }
            }
            System.out.println("Too many failed attempts. Please try again later.");
        }

        // Creates a resident account using validated user input.
        private void signUp() {
            String first = askRequired("First name");
            String last = askRequired("Last name");
            String email = askRequired("Email");
            String contact = askRequired("Contact number (09XXXXXXXXX)");
            String password = askRequired("Password");
            String confirm = askRequired("Confirm password");
            SERVICES.auth.registerResident(first, last, email, contact, password, confirm);
            System.out.println("Account created. You may now log in.");
        }
    }

    // ================================================================
    // BASE MENU: abstraction and shared menu behavior.
    // ================================================================
    static abstract class BaseMenu {
        protected final User user;
        BaseMenu(User user) { this.user = user; }

        // ABSTRACT METHODS: subclasses must provide their own menu title and actions.
        abstract String getTitle();
        abstract void showOptions();

        void run() {
            boolean active = true;
            while (active) {
                System.out.println("\n========== " + getTitle() + " ==========");
                showOptions();
                int choice = readMenuChoice();
                try {
                    if (choice == 0) active = false;
                    else handleChoice(choice);
                } catch (BarangayError error) {
                    System.out.println("! " + error.getMessage());
                }
            }
            SERVICES.auth.logout();
            System.out.println("Logged out.");
        }

        // Each menu defines its own action mapping.
        abstract void handleChoice(int choice);

        protected int readMenuChoice() {
            System.out.print("Select an option: ");
            try { return Integer.parseInt(INPUT.nextLine().trim()); }
            catch (NumberFormatException error) { return -1; }
        }

        protected void accountSettings() {
            System.out.println("Logged in as: " + user.getEmail());
            int option = choose("ACCOUNT SETTINGS", new String[]{"Change email", "Change password"});
            if (option == 1) {
                String email = askRequired("New email");
                String password = askRequired("Current password");
                SERVICES.auth.changeEmail(user, email, password);
                System.out.println("Email updated.");
            } else if (option == 2) {
                String oldPassword = askRequired("Current password");
                String newPassword = askRequired("New password");
                String confirm = askRequired("Confirm new password");
                SERVICES.auth.changePassword(user, oldPassword, newPassword, confirm);
                System.out.println("Password updated.");
            }
        }
    }

    // ================================================================
    // RESIDENT MENU: resident-specific features.
    // ================================================================
    static class ResidentMenu extends BaseMenu {
        private final Resident resident;
        ResidentMenu(Resident resident) { super(resident); this.resident = resident; }

        @Override String getTitle() { return "BARANGAYKONEK - " + resident.getFullName(); }

        @Override void showOptions() {
            System.out.println("1. Dashboard");
            System.out.println("2. Document requests");
            System.out.println("3. File / view complaints");
            System.out.println("4. Health record");
            System.out.println("5. Announcements");
            System.out.println("6. Update profile");
            System.out.println("7. Account settings");
            System.out.println("0. Log out");
        }

        @Override void handleChoice(int choice) {
            switch (choice) {
                case 1 -> dashboard();
                case 2 -> documentMenu();
                case 3 -> complaintMenu();
                case 4 -> healthMenu();
                case 5 -> SERVICES.announcements.display();
                case 6 -> updateProfile();
                case 7 -> accountSettings();
                default -> System.out.println("Invalid option.");
            }
        }

        private void dashboard() {
            System.out.println("\n--- RESIDENT DASHBOARD ---");
            System.out.println("Name: " + resident.getFullName());
            System.out.println("Email: " + resident.getEmail());
            System.out.println("Address: " + resident.getAddress());
            System.out.println("Document requests: " + resident.getDocuments().size());
            System.out.println("Complaints: " + resident.getComplaints().size());
            System.out.println("Health record: " + (resident.getHealthRecord().hasVitals() ? "Available" : "Not yet updated"));
            System.out.println("Latest announcements: " + SERVICES.announcements.getAnnouncementCount());
            System.out.println("Barangay: San Roque");
            System.out.println("Office hours: Monday-Saturday, 7:00 AM-4:00 PM");
        }

        private void documentMenu() {
            int option = choose("DOCUMENT REQUESTS",
                new String[]{"Submit request", "View request history"});
            if (option == 1) {
                String[] types = {"Certificate of Residency", "Barangay Clearance",
                    "Business Permit", "Certificate of Indigency", "Good Moral Certificate"};
                int type = choose("Choose document type", types);
                if (type == 0) return;
                String purpose = askRequired("Purpose");
                String payment = askRequired("Payment mode (Cash/GCash/Maya)");
                DocumentRequest request = SERVICES.documents.submit(
                    resident, types[type - 1], purpose, payment);
                System.out.println("Request submitted. Status: " + request.getStatus());
                System.out.println("Processing fee: PHP " + request.getFee());
            } else if (option == 2) {
                if (resident.getDocuments().isEmpty()) System.out.println("No document requests yet.");
                for (DocumentRequest request : resident.getDocuments()) System.out.println(request);
            }
        }

        private void complaintMenu() {
            int option = choose("COMPLAINTS", new String[]{"File a complaint", "View complaints"});
            if (option == 1) {
                String subject = askRequired("Subject");
                String details = askRequired("Description");
                SERVICES.complaints.file(resident, subject, details);
                System.out.println("Complaint submitted. Status: RECEIVED");
            } else if (option == 2) {
                for (Complaint complaint : resident.getComplaints()) System.out.println(complaint);
                if (resident.getComplaints().isEmpty()) System.out.println("No complaints found.");
            }
        }

        // HEALTH RECORD MENU: residents can view and update their own health information.
        private void healthMenu() {
            boolean viewing = true;
            while (viewing) {
                int option = choose("HEALTH RECORD", new String[]{"View health record", "Update height, weight, and blood type"});
                if (option == 1) {
                    displayHealthRecord(resident);
                } else if (option == 2) {
                    double height = askPositiveDouble("Height in centimeters");
                    double weight = askPositiveDouble("Weight in kilograms");
                    String blood = askRequired("Blood type (A+, A-, B+, B-, AB+, AB-, O+, O-)");
                    resident.getHealthRecord().setVitals(height, weight, blood);
                    System.out.println("Health record updated successfully.");
                } else {
                    viewing = false;
                }
            }
        }

        private void updateProfile() {
            resident.setAddress(askRequired("New address"));
            resident.setContactNo(askRequired("New contact number"));
            System.out.println("Profile updated.");
        }
    }

    // ================================================================
    // STAFF MENU: staff can process resident requests and complaints.
    // ================================================================
    static class StaffMenu extends BaseMenu {
        StaffMenu(Staff staff) { super(staff); }
        @Override String getTitle() { return "BARANGAYKONEK STAFF - " + user.getFullName(); }

        @Override void showOptions() {
            System.out.println("1. View document requests");
            System.out.println("2. View complaints");
            System.out.println("3. Post announcement");
            System.out.println("4. Manage resident health record");
            System.out.println("5. Account settings");
            System.out.println("6. View announcements");
            System.out.println("0. Log out");
        }

        @Override void handleChoice(int choice) {
            switch (choice) {
                case 1 -> SERVICES.documents.displayAll();
                case 2 -> SERVICES.complaints.displayAll();
                case 3 -> {
                    String title = askRequired("Announcement title");
                    String message = askRequired("Announcement message");
                    SERVICES.announcements.post(title, message);
                    System.out.println("Announcement posted.");
                }
                case 4 -> manageResidentHealthRecord();
                case 5 -> accountSettings();
                case 6 -> SERVICES.announcements.display();
                default -> System.out.println("Invalid option.");
            }
        }

        // Staff must identify the resident instead of always editing the first account.
        private void manageResidentHealthRecord() {
            String email = askRequired("Resident email");
            Resident resident = SERVICES.auth.findResidentByEmail(email);
            if (resident == null) throw new NotFoundError("No resident account found for that email.");

            int option = choose("HEALTH RECORD - " + resident.getFullName(),
                new String[]{"View health record", "Add immunization", "Update height, weight, and blood type"});
            if (option == 1) {
                displayHealthRecord(resident);
            } else if (option == 2) {
                resident.getHealthRecord().addImmunization(askRequired("Vaccine name"));
                System.out.println("Immunization added for " + resident.getFullName());
            } else if (option == 3) {
                double height = askPositiveDouble("Height in centimeters");
                double weight = askPositiveDouble("Weight in kilograms");
                String blood = askRequired("Blood type");
                resident.getHealthRecord().setVitals(height, weight, blood);
                System.out.println("Health record updated for " + resident.getFullName());
            }
        }
    }
}

// =====================================================================
// SOURCE SECTION: Accounts.java
// The classes from this original file are kept together in this one file.
// =====================================================================

// ACCOUNT CLASSES AND ACCOUNT CONTROL
// This file groups user types, account storage access, and login/registration logic.
