// RECORD MODEL: public barangay announcement.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class Announcement {
    private final String title;
    private final String message;
    private final LocalDate postedOn;
    Announcement(String title, String message) {
        this.title = title;
        this.message = message;
        this.postedOn = LocalDate.now();
    }
    public String getTitle() { return title; }
    public String getMessage() { return message; }
    public LocalDate getPostedOn() { return postedOn; }

    @Override public String toString() {
        return title + " (" + BarangayKonek.formatDate(postedOn) + "): " + message;
    }
}

// =====================================================================
// SOURCE SECTION: Services.java
// The classes from this original file are kept together in this one file.
// =====================================================================

// BUSINESS LOGIC SERVICES
// These classes process requests and use DataStorage for shared application data.
