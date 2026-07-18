package com.example.studentmanagement.service;

import com.example.studentmanagement.entity.AppUser;
import com.example.studentmanagement.entity.Attendance;
import com.example.studentmanagement.entity.AttendanceStatus;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.StudentNotFoundException;
import com.example.studentmanagement.exception.UserNotFoundException;
import com.example.studentmanagement.repository.AttendanceRepository;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;
    private final UserRepository userRepository;

    public AttendanceService(AttendanceRepository attendanceRepository, StudentRepository studentRepository, UserRepository userRepository) {
        this.attendanceRepository = attendanceRepository;
        this.studentRepository = studentRepository;
        this.userRepository = userRepository;
    }

    /** Marks (or updates) attendance for one student on one date. */
    @Transactional
    public Attendance markAttendance(Long studentId, LocalDate date, AttendanceStatus status, String markedByUsername) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new StudentNotFoundException("No student found with id " + studentId));

        Attendance record = attendanceRepository.findByStudent_IdAndAttendanceDate(studentId, date)
                .orElseGet(Attendance::new);
        record.setStudent(student);
        record.setAttendanceDate(date);
        record.setStatus(status);
        record.setMarkedBy(markedByUsername);
        record.setMarkedAt(java.time.LocalDateTime.now());
        return attendanceRepository.save(record);
    }

    /** Returns the roster for a course with any existing attendance for that date attached. */
    public List<Student> getStudentsByCourse(String course) {
        return studentRepository.findAll().stream()
                .filter(s -> course == null || course.isBlank() || s.getCourse().equalsIgnoreCase(course))
                .toList();
    }

    public List<Attendance> getAttendanceForCourseAndDate(String course, LocalDate date) {
        if (course == null || course.isBlank()) {
            return attendanceRepository.findByAttendanceDate(date);
        }
        return attendanceRepository.findByAttendanceDateAndStudent_CourseIgnoreCase(date, course);
    }

    public List<Attendance> getAttendanceForStudent(Long studentId) {
        if (!studentRepository.existsById(studentId)) {
            throw new StudentNotFoundException("No student found with id " + studentId);
        }
        return attendanceRepository.findByStudent_IdOrderByAttendanceDateDesc(studentId);
    }

    /** Resolves the logged-in student's own attendance history from their username. */
    public List<Attendance> getMyAttendance(String username) {
        AppUser user = userRepository.findByUsernameIgnoreCase(username)
                .orElseThrow(() -> new UserNotFoundException("No user found with username: " + username));
        if (user.getStudentId() == null) {
            throw new StudentNotFoundException("This account is not linked to a student record");
        }
        return attendanceRepository.findByStudent_IdOrderByAttendanceDateDesc(user.getStudentId());
    }
}
