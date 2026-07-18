package com.example.studentmanagement.config;

import com.example.studentmanagement.entity.*;
import com.example.studentmanagement.repository.AttendanceRepository;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

/**
 * Seeds the well-known demo accounts on first startup so the credentials
 * shown on the login screen keep working exactly as before — they are real
 * database rows now instead of hardcoded InMemoryUserDetailsManager entries.
 * Also seeds a small student roster + attendance history purely so the
 * Attendance and Student Directory screens aren't empty on a fresh install.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final AttendanceRepository attendanceRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, StudentRepository studentRepository,
                       AttendanceRepository attendanceRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.attendanceRepository = attendanceRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return; // Already seeded (or a real deployment) — never overwrite existing data.
        }

        seedNonStudentAccount("superadmin", "super123", "System Super Admin", "superadmin@edusphere.local", Role.SUPER_ADMIN);
        seedNonStudentAccount("admin", "admin123", "Admin Staff", "admin@edusphere.local", Role.ADMIN);
        seedNonStudentAccount("faculty", "faculty123", "Faculty Member", "faculty@edusphere.local", Role.FACULTY);

        Student demoStudent = new Student();
        demoStudent.setName("Aarav Mehta");
        demoStudent.setEmail("aarav.mehta@edusphere.local");
        demoStudent.setCourse("Computer Science");
        demoStudent.setUsername("student");
        demoStudent = studentRepository.save(demoStudent);

        AppUser studentUser = new AppUser("student", passwordEncoder.encode("student123"),
                "Aarav Mehta", "aarav.mehta@edusphere.local", Role.STUDENT, false);
        studentUser.setStudentId(demoStudent.getId());
        userRepository.save(studentUser);

        // A few classmates so faculty has a real roster to take attendance for.
        String[][] classmates = {
                {"Priya Sharma", "priya.sharma@edusphere.local", "Computer Science"},
                {"Rohan Gupta", "rohan.gupta@edusphere.local", "Computer Science"},
                {"Isha Verma", "isha.verma@edusphere.local", "Mathematics"},
                {"Karan Nair", "karan.nair@edusphere.local", "Mathematics"}
        };
        for (String[] c : classmates) {
            Student s = new Student();
            s.setName(c[0]);
            s.setEmail(c[1]);
            s.setCourse(c[2]);
            studentRepository.save(s);
        }

        // Seed the last 7 days of attendance for the demo student so the
        // "My Attendance" calendar shows something real on first login.
        AttendanceStatus[] pattern = {AttendanceStatus.PRESENT, AttendanceStatus.PRESENT, AttendanceStatus.LATE,
                AttendanceStatus.PRESENT, AttendanceStatus.ABSENT, AttendanceStatus.PRESENT, AttendanceStatus.PRESENT};
        for (int i = 0; i < pattern.length; i++) {
            Attendance a = new Attendance();
            a.setStudent(demoStudent);
            a.setAttendanceDate(LocalDate.now().minusDays(pattern.length - i));
            a.setStatus(pattern[i]);
            a.setMarkedBy("faculty");
            attendanceRepository.save(a);
        }
    }

    private void seedNonStudentAccount(String username, String rawPassword, String fullName, String email, Role role) {
        AppUser user = new AppUser(username, passwordEncoder.encode(rawPassword), fullName, email, role, false);
        userRepository.save(user);
    }
}
