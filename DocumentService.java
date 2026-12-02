// SERVICE: document request submission and display.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class DocumentService {
    private final DataStorage storage;
    DocumentService(DataStorage storage) { this.storage = storage; }

    public DocumentRequest submit(Resident resident, String type, String purpose, String payment) {
        if (purpose.length() < 3) throw new ValidationError("Purpose is too short.");
        DocumentRequest request = new DocumentRequest(resident, type, purpose, payment);
        resident.getDocuments().add(request);
        return request;
    }
    public void displayAll() {
        System.out.println("--- DOCUMENT REQUESTS ---");
        // Iteration through an ArrayList displays every resident request.
        for (User user : storage.getUsers()) {
            if (user instanceof Resident) {
                for (DocumentRequest request : ((Resident) user).getDocuments())
                    System.out.println(((Resident) user).getFullName() + " - " + request);
            }
        }
    }
}
