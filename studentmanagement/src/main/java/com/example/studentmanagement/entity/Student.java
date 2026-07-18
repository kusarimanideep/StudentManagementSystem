package com.example.studentmanagement.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name="students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message="Name is required")
    private String name;

    @NotBlank(message="Course is required")
    private String course;

    @Email(message="Invalid Email")
    @NotBlank(message="Email is required")
    private String email;

    /** Optional link to the app_users row for this student's login account. */
    @Column(unique = true)
    private String username;

    public Student(){}

    public Student(String name,String course,String email){
        this.name=name;
        this.course=course;
        this.email=email;
    }
}