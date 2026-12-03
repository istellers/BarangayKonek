// =====================================================================
// ERROR HANDLING - ALL CUSTOM EXCEPTIONS IN ONE FILE
// This file groups every custom exception so they are easier to locate
// and explain during the OOP presentation.
// BarangayError is the parent class; the remaining classes inherit from it.
// =====================================================================

class ErrorHandling {
    // Referenced by the main program so javac can discover this source file
    // even when the user compiles only BarangayKonek.java.
    static void initialize() { }
}

class BarangayError extends RuntimeException {
    BarangayError(String message) { super(message); }
}

class AuthenticationError extends BarangayError {
    AuthenticationError(String message) { super(message); }
}

class CancelledAction extends BarangayError {
    CancelledAction(String message) { super(message); }
}

// =====================================================================
// SOURCE SECTION: Records.java
// The classes from this original file are kept together in this one file.
// =====================================================================

// DATA MODELS: health records, requests, complaints, and announcements.

class DuplicateAccountError extends BarangayError {
    DuplicateAccountError(String message) { super(message); }
}

class NotFoundError extends BarangayError {
    NotFoundError(String message) { super(message); }
}

class ValidationError extends BarangayError {
    ValidationError(String message) { super(message); }
}
