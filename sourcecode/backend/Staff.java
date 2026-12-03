// ACCOUNT MODEL: staff profile and staff permissions.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class Staff extends User {
    private final String position;
    Staff(String first, String last, String email, String contact, String password, String position) {
        super(first, last, email, contact, password);
        this.position = position;
    }
    @Override public String getRole() { return "Barangay Staff"; }
    @Override public String greeting() { return "Good day, " + position + "!"; }
}
