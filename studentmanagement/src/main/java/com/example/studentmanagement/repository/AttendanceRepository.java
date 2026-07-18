package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByStudent_IdOrderByAttendanceDateDesc(Long studentId);

    List<Attendance> findByAttendanceDateAndStudent_CourseIgnoreCase(LocalDate attendanceDate, String course);

    List<Attendance> findByAttendanceDate(LocalDate attendanceDate);

    Optional<Attendance> findByStudent_IdAndAttendanceDate(Long studentId, LocalDate attendanceDate);
}
