// SERVICE: complaint filing and display.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class ComplaintService {
    private final DataStorage storage;
    ComplaintService(DataStorage storage) { this.storage = storage; }

    public void file(Resident resident, String subject, String details) {
        if (subject.length() < 3 || details.length() < 10)
            throw new ValidationError("Please provide a more detailed complaint.");
        resident.getComplaints().add(new Complaint(resident, subject, details));
    }
    public void displayAll() {
        System.out.println("--- COMPLAINTS ---");
        for (User user : storage.getUsers()) {
            if (user instanceof Resident) {
                for (Complaint complaint : ((Resident) user).getComplaints())
                    System.out.println(((Resident) user).getFullName() + " - " + complaint);
            }
        }
    }
}
