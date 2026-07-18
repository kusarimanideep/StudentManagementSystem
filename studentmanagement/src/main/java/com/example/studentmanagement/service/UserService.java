package com.example.studentmanagement.service;

import com.example.studentmanagement.entity.AppUser;
import com.example.studentmanagement.entity.Role;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.DuplicateUsernameException;
import com.example.studentmanagement.exception.InvalidPasswordException;
import com.example.studentmanagement.exception.UserNotFoundException;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.repository.UserRepository;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UserService implements UserDetailsService {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, StudentRepository studentRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        AppUser user = userRepository.findByUsernameIgnoreCase(username)
                .orElseThrow(() -> new UsernameNotFoundException("No user found with username: " + username));

        return org.springframework.security.core.userdetails.User
                .withUsername(user.getUsername())
                .password(user.getPassword())
                .disabled(!user.isEnabled())
                .authorities(List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().name())))
                .build();
    }

    public AppUser getByUsername(String username) {
        return userRepository.findByUsernameIgnoreCase(username)
                .orElseThrow(() -> new UserNotFoundException("No user found with username: " + username));
    }

    public List<AppUser> getAllUsers() {
        return userRepository.findAll();
    }

    /**
     * Creates a new account with an admin-supplied initial password (the
     * admin/faculty creating the account chooses it and hands it to the new
     * user directly). The new user must still change it on first login.
     * When role == STUDENT, a matching Student directory record is created
     * (or an existing unlinked one can be attached via existingStudentId).
     */
    @Transactional
    public CreatedAccount createUser(String username, String rawPassword, String fullName, String email,
                                      Role role, String course, Long existingStudentId) {
        if (userRepository.existsByUsernameIgnoreCase(username)) {
            throw new DuplicateUsernameException(username);
        }
        if (rawPassword == null || rawPassword.length() < 6) {
            throw new IllegalArgumentException("Initial password must be at least 6 characters long");
        }

        AppUser user = new AppUser();
        user.setUsername(username.trim());
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setFullName(fullName);
        user.setEmail(email);
        user.setRole(role);
        user.setMustChangePassword(true);

        if (role == Role.STUDENT) {
            Student student;
            if (existingStudentId != null) {
                student = studentRepository.findById(existingStudentId)
                        .orElseThrow(() -> new UserNotFoundException("No student record found with id " + existingStudentId));
            } else {
                student = new Student();
                student.setName(fullName);
                student.setEmail(email != null ? email : username + "@edusphere.local");
                student.setCourse(course != null && !course.isBlank() ? course : "Unassigned");
                student = studentRepository.save(student);
            }
            student.setUsername(user.getUsername());
            studentRepository.save(student);
            user.setStudentId(student.getId());
        }

        AppUser saved = userRepository.save(user);
        return new CreatedAccount(saved, rawPassword);
    }

    @Transactional
    public void changePassword(String username, String currentPassword, String newPassword) {
        AppUser user = getByUsername(username);
        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new InvalidPasswordException("Current password is incorrect");
        }
        if (newPassword == null || newPassword.length() < 6) {
            throw new IllegalArgumentException("New password must be at least 6 characters long");
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        user.setMustChangePassword(false);
        userRepository.save(user);
    }

    @Transactional
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new UserNotFoundException("No user found with id " + id);
        }
        userRepository.deleteById(id);
    }

    public record CreatedAccount(AppUser user, String temporaryPassword) {
    }
}
