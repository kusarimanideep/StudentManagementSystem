package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.StudentNotFoundException;
import com.example.studentmanagement.service.StudentService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(StudentController.class)
@WithMockUser(username = "admin", roles = {"ADMIN"})
public class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private StudentService studentService;

    @Autowired
    private ObjectMapper objectMapper;

    private Student student;

    @BeforeEach
    void setUp() {
        student = new Student("Bob Ross", "Painting", "bob@example.com");
        student.setId(1L);
    }

    @Test
    void testAddStudent_Success() throws Exception {
        when(studentService.saveStudent(any(Student.class))).thenReturn(student);

        mockMvc.perform(post("/students").with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(student)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Bob Ross"))
                .andExpect(jsonPath("$.email").value("bob@example.com"));
    }

    @Test
    void testAddStudent_ValidationFailed() throws Exception {
        Student invalidStudent = new Student("", "Painting", "invalid-email");

        mockMvc.perform(post("/students").with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidStudent)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Validation Failed"))
                .andExpect(jsonPath("$.errors.name").exists())
                .andExpect(jsonPath("$.errors.email").exists());
    }

    @Test
    void testGetStudentById_Success() throws Exception {
        when(studentService.getStudentById(1L)).thenReturn(student);

        mockMvc.perform(get("/students/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Bob Ross"));
    }

    @Test
    void testGetStudentById_NotFound() throws Exception {
        when(studentService.getStudentById(2L)).thenThrow(new StudentNotFoundException("Student not found with ID : 2"));

        mockMvc.perform(get("/students/2"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.message").value("Student not found with ID : 2"));
    }

    @Test
    void testUpdateStudent_Success() throws Exception {
        Student updatedStudent = new Student("Bob Ross Jr", "Advanced Painting", "bob.jr@example.com");
        updatedStudent.setId(1L);
        when(studentService.updateStudent(eq(1L), any(Student.class))).thenReturn(updatedStudent);

        mockMvc.perform(put("/students/1").with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updatedStudent)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Bob Ross Jr"))
                .andExpect(jsonPath("$.course").value("Advanced Painting"));
    }

    @Test
    void testDeleteStudent_Success() throws Exception {
        when(studentService.deleteStudent(1L)).thenReturn("Student Deleted Successfully");

        mockMvc.perform(delete("/students/1").with(csrf()))
                .andExpect(status().isOk())
                .andExpect(content().string("Student Deleted Successfully"));
    }

    @Test
    @WithMockUser(username = "student", roles = {"STUDENT"})
    void testDeleteStudent_ForbiddenForStudent() throws Exception {
        mockMvc.perform(delete("/students/1").with(csrf()))
                .andExpect(status().isForbidden());
    }
}
