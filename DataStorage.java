// DATA STORAGE: shared in-memory collections for users and announcements.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class DataStorage {
    private final ArrayList<User> users = new ArrayList<>();
    private final ArrayList<Announcement> announcements = new ArrayList<>();

    public void addUser(User user) { users.add(user); }
    public ArrayList<User> getUsers() { return users; }

    // Finds a resident account by email for staff record management.
    public Resident findResidentByEmail(String email) {
        for (User user : users) {
            if (user instanceof Resident && user.getEmail().equalsIgnoreCase(email)) {
                return (Resident) user;
            }
        }
        return null;
    }

    // Counts registered residents for dashboard summaries.
    public int getResidentCount() {
        int count = 0;
        for (User user : users) {
            if (user instanceof Resident) count++;
        }
        return count;
    }

    public User findUserByEmail(String email) {
        for (User user : users) {
            if (user.getEmail().equalsIgnoreCase(email)) return user;
        }
        return null;
    }

    public void addAnnouncement(Announcement announcement) { announcements.add(announcement); }
    public ArrayList<Announcement> getAnnouncements() { return announcements; }
}

// =====================================================================
// SOURCE SECTION: ErrorHandling.java
// The classes from this original file are kept together in this one file.
// =====================================================================

// CUSTOM EXCEPTION CLASSES
// These exceptions represent errors specific to BarangayKonek.
