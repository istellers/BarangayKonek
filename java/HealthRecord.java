// HEALTH RECORDS: resident vitals and immunization details.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class HealthRecord {
    private double heightCm;
    private double weightKg;
    private String bloodType = "Not set";
    private final ArrayList<String> immunizations = new ArrayList<>();

    public void setVitals(double height, double weight, String blood) {
        if (height < 50 || height > 250 || weight < 2 || weight > 300)
            throw new ValidationError("Height or weight is outside the accepted range.");
        String[] validBloodTypes = {"A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"};
        boolean valid = false;
        for (String type : validBloodTypes) if (type.equalsIgnoreCase(blood)) valid = true;
        if (!valid) throw new ValidationError("Invalid blood type.");
        heightCm = height;
        weightKg = weight;
        bloodType = blood.toUpperCase();
    }
    public double getHeightCm() { return heightCm; }
    public double getWeightKg() { return weightKg; }
    public String getBloodType() { return bloodType; }
    public ArrayList<String> getImmunizations() { return immunizations; }
    public void addImmunization(String vaccine) {
        if (vaccine == null || vaccine.trim().isEmpty())
            throw new ValidationError("Vaccine name cannot be empty.");
        immunizations.add(vaccine.trim());
    }

    // Returns true only after height and weight have been entered.
    public boolean hasVitals() { return heightCm > 0 && weightKg > 0; }

    // Calculates BMI only when valid height and weight are available.
    public double calculateBmi() {
        if (!hasVitals()) throw new ValidationError("Height and weight have not been recorded.");
        double heightMeters = heightCm / 100.0;
        return weightKg / (heightMeters * heightMeters);
    }
}
