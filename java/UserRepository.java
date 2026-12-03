// ACCOUNT DATA ACCESS: finds and stores user accounts.
// This file is compiled automatically when BarangayKonek.java is compiled.

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Scanner;

class UserRepository {
    private final DataStorage storage;
    UserRepository(DataStorage storage) { this.storage = storage; }
    // Adds, searches, and retrieves accounts through the central data storage.
    public void add(User user) { storage.addUser(user); }
    public User findByEmail(String email) { return storage.findUserByEmail(email); }
    public ArrayList<User> getAll() { return storage.getUsers(); }
    public Resident findResidentByEmail(String email) { return storage.findResidentByEmail(email); }
}
