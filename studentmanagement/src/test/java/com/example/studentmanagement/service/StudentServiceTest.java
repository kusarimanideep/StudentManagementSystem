package com.example.studentmanagement.service;

import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.StudentNotFoundException;
import com.example.studentmanagement.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    private Student student;

    @BeforeEach
    void setUp() {
        student = new Student("Alice Smith", "Computer Science", "alice@example.com");
        student.setId(1L);
    }

    @Test
    void testSaveStudent() {
        when(studentRepository.save(any(Student.class))).thenReturn(student);
        Student saved = studentService.saveStudent(student);
        assertNotNull(saved);
        assertEquals("Alice Smith", saved.getName());
        verify(studentRepository, times(1)).save(student);
    }

    @Test
    void testGetStudentById_Success() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));
        Student found = studentService.getStudentById(1L);
        assertNotNull(found);
        assertEquals(1L, found.getId());
    }

    @Test
    void testGetStudentById_NotFound() {
        when(studentRepository.findById(2L)).thenReturn(Optional.empty());
        assertThrows(StudentNotFoundException.class, () -> studentService.getStudentById(2L));
    }

    @Test
    void testUpdateStudent_Success() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));
        when(studentRepository.save(any(Student.class))).thenReturn(student);

        Student updatedInfo = new Student("Alice Cooper", "Mathematics", "cooper@example.com");
        Student result = studentService.updateStudent(1L, updatedInfo);

        assertNotNull(result);
        assertEquals("Alice Cooper", result.getName());
        assertEquals("Mathematics", result.getCourse());
        assertEquals("cooper@example.com", result.getEmail());
    }

    @Test
    void testUpdateStudent_NotFound() {
        when(studentRepository.findById(2L)).thenReturn(Optional.empty());
        Student updatedInfo = new Student("Bob", "Art", "bob@example.com");
        assertThrows(StudentNotFoundException.class, () -> studentService.updateStudent(2L, updatedInfo));
    }

    @Test
    void testDeleteStudent_Success() {
        when(studentRepository.existsById(1L)).thenReturn(true);
        doNothing().when(studentRepository).deleteById(1L);

        String msg = studentService.deleteStudent(1L);
        assertEquals("Student Deleted Successfully", msg);
        verify(studentRepository, times(1)).deleteById(1L);
    }

    @Test
    void testDeleteStudent_NotFound() {
        when(studentRepository.existsById(2L)).thenReturn(false);
        assertThrows(StudentNotFoundException.class, () -> studentService.deleteStudent(2L));
        verify(studentRepository, never()).deleteById(anyLong());
    }
}
