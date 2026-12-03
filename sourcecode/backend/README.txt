BARANGAYKONEK - MODULAR JAVA PROJECT

IMPORTANT:
Keep all .java files in this same folder.

You only need to compile and run the MAIN file.

In the VS Code terminal, make sure the terminal is inside this folder, then run:

    javac BarangayKonek.java
    java BarangayKonek

Java's compiler will automatically find and compile the dependent source files
because each dependent class is in a matching .java filename.

Do NOT use "javac *.java" unless you want to compile every file explicitly.
Do NOT compile only the main file from a different folder.
Do NOT move individual .java files into separate folders.

The project uses the default package and in-memory storage. Data resets when
the application closes.

Demo accounts:
Staff:
  Email: admin@barangaykonek.ph
  Password: Admin12345

Resident:
  Email: cress@gmail.com
  Password: Password123

ERROR HANDLING ORGANIZATION
All custom exceptions are now grouped in ErrorHandling.java: BarangayError, AuthenticationError, CancelledAction, DuplicateAccountError, NotFoundError, and ValidationError. The main method calls ErrorHandling.initialize() so compiling only BarangayKonek.java also discovers ErrorHandling.java automatically.
