// SERVICE COORDINATOR: connects storage, accounts, and application services.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class Services {
    final DataStorage data = new DataStorage();
    final UserRepository users = new UserRepository(data);
    final AuthService auth = new AuthService(users);
    final DocumentService documents = new DocumentService(data);
    final ComplaintService complaints = new ComplaintService(data);
    final AnnouncementService announcements = new AnnouncementService(data);

    // Creates demo accounts and sample barangay information.
    void seedDemoData(String[] emails, String[] passwords) {
        try {
            auth.registerStaff("Barangay", "Staff", emails[0], "09652376531",
                passwords[0], "Barangay Secretary");
            Resident resident = auth.registerResident("Cress", "Sandejas", emails[1],
                "09171234567", passwords[1], passwords[1]);
            resident.setAddress("280 Sitio Satabitabi Lang, Brgy. San Roque");
            resident.getHealthRecord().setVitals(171, 50, "B+");
            resident.getHealthRecord().addImmunization("Hepatitis B");
            announcements.post("General Assembly", "All household heads are invited to the year-end assembly.");
            announcements.post("Free Medical Check-up", "Visit the barangay health center for a free consultation.");
            documents.submit(resident, "Certificate of Residency", "Personal use", "Cash");
            complaints.file(resident, "Noise from karaoke",
                "Loud karaoke every night past 10 PM near Purok 3.");
        } catch (BarangayError error) {
            // try-catch prevents invalid demo data from abruptly stopping the program.
            System.out.println("Demo data warning: " + error.getMessage());
        } finally {
            // finally runs whether the try block succeeds or an exception occurs.
            System.out.println("Demo data initialization finished.");
        }
    }
}
