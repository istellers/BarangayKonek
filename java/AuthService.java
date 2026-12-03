// ACCOUNT MANAGEMENT: registration, login, and authentication.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class AuthService {
    private final UserRepository repository;
    private User currentUser;
    AuthService(UserRepository repository) { this.repository = repository; }

    public Resident registerResident(String first, String last, String email,
            String contact, String password, String confirm) {
        if (!password.equals(confirm)) throw new ValidationError("Passwords do not match.");
        if (repository.findByEmail(email) != null)
            throw new DuplicateAccountError("Email is already registered.");
        Resident resident = new Resident(first, last, email, contact, password);
        repository.add(resident);
        return resident;
    }

    public Staff registerStaff(String first, String last, String email,
            String contact, String password, String position) {
        if (repository.findByEmail(email) != null)
            throw new DuplicateAccountError("Email is already registered.");
        Staff staff = new Staff(first, last, email, contact, password, position);
        repository.add(staff);
        return staff;
    }

    public User login(String email, String password) {
        User user = repository.findByEmail(email);
        if (user == null || !user.verifyPassword(password))
            throw new AuthenticationError("Invalid email or password.");
        currentUser = user;
        return user;
    }
    public void logout() { currentUser = null; }
    UserRepository getRepository() { return repository; }
    public void changeEmail(User user, String email, String password) {
        if (!user.verifyPassword(password)) throw new AuthenticationError("Incorrect password.");
        if (repository.findByEmail(email) != null)
            throw new DuplicateAccountError("Email is already registered.");
        user.setEmail(email);
    }
    public void changePassword(User user, String oldPassword, String newPassword, String confirm) {
        if (!user.verifyPassword(oldPassword)) throw new AuthenticationError("Incorrect password.");
        if (!newPassword.equals(confirm)) throw new ValidationError("Passwords do not match.");
        user.setPassword(newPassword);
    }
    public Resident firstResident() {
        for (User user : repository.getAll()) if (user instanceof Resident) return (Resident) user;
        return null;
    }

    // Allows authorized staff features to select the correct resident record.
    public Resident findResidentByEmail(String email) {
        return repository.findResidentByEmail(email);
    }
}

// =====================================================================
// SOURCE SECTION: DataStorage.java
// The classes from this original file are kept together in this one file.
// =====================================================================

// CENTRAL DATA STORAGE
// All registered accounts and announcements are held here while the program runs.
// Resident-owned document requests, complaints, and health records are stored in each Resident object.
