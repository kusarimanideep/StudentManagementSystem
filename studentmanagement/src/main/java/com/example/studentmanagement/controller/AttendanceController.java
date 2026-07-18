package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Attendance;
import com.example.studentmanagement.entity.AttendanceStatus;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.service.AttendanceService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    /** Faculty: roster for a course/date, with any already-marked status attached. */
    @GetMapping("/class")
    public List<Map<String, Object>> getClassRoster(@RequestParam(required = false) String course,
                                                      @RequestParam(required = false) String date) {
        LocalDate targetDate = (date == null || date.isBlank()) ? LocalDate.now() : LocalDate.parse(date);
        List<Student> students = attendanceService.getStudentsByCourse(course);
        List<Attendance> marked = attendanceService.getAttendanceForCourseAndDate(course, targetDate);
        Map<Long, AttendanceStatus> byStudent = new HashMap<>();
        marked.forEach(a -> byStudent.put(a.getStudent().getId(), a.getStatus()));

        return students.stream().map(s -> {
            Map<String, Object> row = new HashMap<>();
            row.put("studentId", s.getId());
            row.put("name", s.getName());
            row.put("course", s.getCourse());
            row.put("status", byStudent.getOrDefault(s.getId(), null));
            return row;
        }).toList();
    }

    /** Faculty/Admin: mark a single student for a date. */
    @PostMapping("/mark")
    public Attendance markOne(@RequestBody MarkRequest request, Authentication authentication) {
        LocalDate date = (request.date() == null || request.date().isBlank()) ? LocalDate.now() : LocalDate.parse(request.date());
        return attendanceService.markAttendance(request.studentId(), date, AttendanceStatus.valueOf(request.status().toUpperCase()), authentication.getName());
    }

    /** Faculty/Admin: mark a whole class in one call. */
    @PostMapping("/mark-bulk")
    public List<Attendance> markBulk(@RequestBody BulkMarkRequest request, Authentication authentication) {
        LocalDate date = (request.date() == null || request.date().isBlank()) ? LocalDate.now() : LocalDate.parse(request.date());
        return request.entries().stream()
                .map(e -> attendanceService.markAttendance(e.studentId(), date, AttendanceStatus.valueOf(e.status().toUpperCase()), authentication.getName()))
                .toList();
    }

    /** Admin/Faculty: view a specific student's full history. */
    @GetMapping("/student/{studentId}")
    public List<Attendance> getForStudent(@PathVariable Long studentId) {
        return attendanceService.getAttendanceForStudent(studentId);
    }

    /** Student: view my own attendance history. */
    @GetMapping("/me")
    public List<Attendance> getMyAttendance(Authentication authentication) {
        return attendanceService.getMyAttendance(authentication.getName());
    }

    public record MarkRequest(Long studentId, String date, String status) {
    }

    public record BulkEntry(Long studentId, String status) {
    }

    public record BulkMarkRequest(String date, List<BulkEntry> entries) {
    }
}
