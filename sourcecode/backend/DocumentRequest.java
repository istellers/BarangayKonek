// RECORD MODEL: document request information and status.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class DocumentRequest {
    private final Resident resident;
    private final String documentType;
    private final String purpose;
    private final String paymentMode;
    private final double fee;
    private RequestStatus status;

    DocumentRequest(Resident resident, String type, String purpose, String paymentMode) {
        this.resident = resident;
        this.documentType = type;
        this.purpose = purpose;
        this.paymentMode = paymentMode;
        this.status = RequestStatus.PENDING;
        // Operators: a conditional expression selects the correct processing fee.
        this.fee = type.equals("Certificate of Residency") ? 50.0 :
            type.equals("Barangay Clearance") ? 100.0 :
            type.equals("Business Permit") ? 300.0 : 0.0;
    }
    public Resident getResident() { return resident; }
    public String getStatus() { return status.toString(); }
    public double getFee() { return fee; }
    public void setStatus(RequestStatus status) { this.status = status; }
    @Override public String toString() {
        return documentType + " | " + purpose + " | " + paymentMode
            + " | PHP " + fee + " | " + status;
    }
}

enum RequestStatus { PENDING, APPROVED, READY_FOR_PICKUP, REJECTED }
