package com.example.studentmanagement.service;

import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.StudentNotFoundException;
import com.example.studentmanagement.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    // Constructor Injection
    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Save Student
    public Student saveStudent(Student student) {
        return studentRepository.save(student);
    }

    // Get All Students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }
    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() ->
                        new StudentNotFoundException("Student not found with ID : "+id));
    }
    public Student updateStudent(Long id, Student student) {
        Student existingStudent = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student not found with ID : " + id));

        existingStudent.setName(student.getName());
        existingStudent.setCourse(student.getCourse());
        existingStudent.setEmail(student.getEmail());

        return studentRepository.save(existingStudent);
    }

    public String deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException("Student not found with ID : " + id);
        }
        studentRepository.deleteById(id);
        return "Student Deleted Successfully";
    }
    public List<Student> searchStudents(String name){
        return studentRepository.findByNameContainingIgnoreCase(name);
    }
    public Page<Student> getStudents(Pageable pageable){

        return studentRepository.findAll(pageable);

    }
    private static final Logger logger = LoggerFactory.getLogger(StudentService.class);
}