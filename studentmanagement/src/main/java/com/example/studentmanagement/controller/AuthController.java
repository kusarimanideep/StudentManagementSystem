package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.AppUser;
import com.example.studentmanagement.service.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public Map<String, Object> getCurrentUser(Authentication authentication) {
        Map<String, Object> userDetails = new HashMap<>();
        if (authentication != null && authentication.isAuthenticated()) {
            userDetails.put("authenticated", true);
            userDetails.put("username", authentication.getName());
            userDetails.put("roles", authentication.getAuthorities().stream()
                    .map(GrantedAuthority::getAuthority)
                    .collect(Collectors.toList()));

            // Enrich with account details (mustChangePassword, full name, linked student id)
            // so the frontend can force a password change and personalize the UI.
            try {
                AppUser user = userService.getByUsername(authentication.getName());
                userDetails.put("fullName", user.getFullName());
                userDetails.put("mustChangePassword", user.isMustChangePassword());
                userDetails.put("studentId", user.getStudentId());
            } catch (Exception ignored) {
                // Account not found in the DB-backed store — treat as a normal login with no extra flags.
                userDetails.put("mustChangePassword", false);
            }
        } else {
            userDetails.put("authenticated", false);
        }
        return userDetails;
    }

    @PostMapping("/change-password")
    public Map<String, Object> changePassword(@RequestBody ChangePasswordRequest request, Authentication authentication) {
        userService.changePassword(authentication.getName(), request.currentPassword(), request.newPassword());
        return Map.of("success", true, "message", "Password updated successfully");
    }

    public record ChangePasswordRequest(String currentPassword, String newPassword) {
    }
}
