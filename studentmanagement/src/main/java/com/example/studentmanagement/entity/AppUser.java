package com.example.studentmanagement.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * Represents a login account. Every account (super admin, admin, faculty or
 * student) has a row here. Student accounts are additionally linked to a
 * {@link Student} record (via studentId) so a logged-in student can look up
 * their own academic data (e.g. attendance).
 */
@Getter
@Setter
@Entity
@Table(name = "app_users")
public class AppUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Username is required")
    @Column(unique = true, nullable = false)
    private String username;

    @NotBlank(message = "Password is required")
    private String password;

    @NotBlank(message = "Full name is required")
    private String fullName;

    @Email(message = "Invalid email")
    private String email;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    /** True until the user changes the temporary/first-login password. */
    @Column(nullable = false)
    private boolean mustChangePassword = false;

    private boolean enabled = true;

    /** Set only for STUDENT accounts — links to the Student record. */
    private Long studentId;

    private LocalDateTime createdAt = LocalDateTime.now();

    public AppUser() {
    }

    public AppUser(String username, String password, String fullName, String email, Role role, boolean mustChangePassword) {
        this.username = username;
        this.password = password;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.mustChangePassword = mustChangePassword;
    }
}
