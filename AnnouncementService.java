// SERVICE: posting and displaying announcements.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class AnnouncementService {
    private final DataStorage storage;
    AnnouncementService(DataStorage storage) { this.storage = storage; }
    public void post(String title, String message) {
        storage.addAnnouncement(new Announcement(title, message));
    }
    public void display() {
        System.out.println("\n--- BARANGAY ANNOUNCEMENTS ---");
        if (storage.getAnnouncements().isEmpty()) {
            System.out.println("No announcements available.");
            return;
        }
        for (Announcement announcement : storage.getAnnouncements()) {
            System.out.println("----------------------------------------");
            System.out.println(announcement);
        }
        System.out.println("----------------------------------------");
    }

    public int getAnnouncementCount() { return storage.getAnnouncements().size(); }
}
