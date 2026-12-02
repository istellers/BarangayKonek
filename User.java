// ACCOUNT MODEL: shared user fields and common account behavior.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

abstract class User {
    private String firstName;
    private String lastName;
    private String email;
    private String contactNo;
    private String password;

    User(String firstName, String lastName, String email, String contactNo, String password) {
        this.firstName = firstName;
        this.lastName = lastName;
        setEmail(email);
        setContactNo(contactNo);
        setPassword(password);
    }

    // Getters and setters protect private fields (encapsulation).
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getFullName() { return firstName + " " + lastName; }
    public String getEmail() { return email; }
    public String getContactNo() { return contactNo; }
    public void setEmail(String email) {
        if (!email.matches("^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$"))
            throw new ValidationError("Enter a valid email address.");
        this.email = email.toLowerCase();
    }
    public void setContactNo(String contactNo) {
        if (!contactNo.matches("^09\\d{9}$"))
            throw new ValidationError("Contact number must contain 11 digits and start with 09.");
        this.contactNo = contactNo;
    }
    public void setPassword(String password) {
        if (password == null || password.length() < 4)
            throw new ValidationError("Password must contain at least 4 characters.");
        this.password = password;
    }
    public boolean verifyPassword(String password) { return this.password.equals(password); }

    // Abstract methods are implemented differently by Resident and Staff.
    public abstract String getRole();
    public abstract String greeting();

    // Method overloading: two versions of display information.
    public String displayInfo() { return getFullName() + " (" + getRole() + ")"; }
    public String displayInfo(boolean includeEmail) {
        return displayInfo() + (includeEmail ? " - " + email : "");
    }
}
