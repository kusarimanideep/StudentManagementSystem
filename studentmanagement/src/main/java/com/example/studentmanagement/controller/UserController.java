package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.AppUser;
import com.example.studentmanagement.entity.Role;
import com.example.studentmanagement.service.UserService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<Map<String, Object>> listUsers() {
        return userService.getAllUsers().stream().map(this::toSafeMap).toList();
    }

    @PostMapping
    public Map<String, Object> createUser(@Valid @RequestBody CreateUserRequest request) {
        Role role;
        try {
            role = Role.valueOf(request.role().trim().toUpperCase());
        } catch (IllegalArgumentException | NullPointerException ex) {
            throw new IllegalArgumentException("Role must be one of SUPER_ADMIN, ADMIN, FACULTY, STUDENT");
        }

        UserService.CreatedAccount created = userService.createUser(
                request.username(), request.password(), request.fullName(), request.email(),
                role, request.course(), request.existingStudentId()
        );

        Map<String, Object> response = new HashMap<>(toSafeMap(created.user()));
        // Returned exactly once so the admin can hand it to the new user.
        response.put("temporaryPassword", created.temporaryPassword());
        return response;
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return Map.of("success", true, "message", "User deleted");
    }

    private Map<String, Object> toSafeMap(AppUser user) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", user.getId());
        map.put("username", user.getUsername());
        map.put("fullName", user.getFullName());
        map.put("email", user.getEmail());
        map.put("role", user.getRole().name());
        map.put("mustChangePassword", user.isMustChangePassword());
        map.put("enabled", user.isEnabled());
        map.put("studentId", user.getStudentId());
        return map;
    }

    public record CreateUserRequest(
            @NotBlank String username,
            @NotBlank(message = "Initial password is required") String password,
            @NotBlank String fullName,
            String email,
            @NotBlank String role,
            String course,
            Long existingStudentId
    ) {
    }
}
