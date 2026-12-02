// RECORD MODEL: resident complaint information.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class Complaint {
    private final Resident resident;
    private final String subject;
    private final String description;
    private String status = "RECEIVED";
    Complaint(Resident resident, String subject, String description) {
        this.resident = resident;
        this.subject = subject;
        this.description = description;
    }
    public Resident getResident() { return resident; }
    public String getSubject() { return subject; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    @Override public String toString() {
        return subject + " | " + description + " | " + status;
    }
}
