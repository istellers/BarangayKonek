// ACCOUNT MODEL: resident profile and resident-owned records.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class Resident extends User {
    private String address = "Not set";
    private final HealthRecord healthRecord;
    private final ArrayList<DocumentRequest> documents = new ArrayList<>();
    private final ArrayList<Complaint> complaints = new ArrayList<>();

    Resident(String first, String last, String email, String contact, String password) {
        super(first, last, email, contact, password); // Calls parent constructor.
        healthRecord = new HealthRecord();
    }
    @Override public String getRole() { return "Resident"; }
    @Override public String greeting() { return "Good day, Resident!"; }
    public String getAddress() { return address; }
    public void setAddress(String address) {
        if (address == null || address.trim().length() < 5)
            throw new ValidationError("Address must contain at least 5 characters.");
        this.address = address.trim();
    }
    public HealthRecord getHealthRecord() { return healthRecord; }
    public ArrayList<DocumentRequest> getDocuments() { return documents; }
    public ArrayList<Complaint> getComplaints() { return complaints; }
}
