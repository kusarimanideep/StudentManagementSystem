package com.example.studentmanagement.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.annotation.web.configurers.HeadersConfigurer;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // Note: accounts now live in the database (see AppUser / UserService / DataSeeder)
    // instead of a hardcoded InMemoryUserDetailsManager, so newly-created
    // student/faculty/admin accounts can actually log in. UserService implements
    // UserDetailsService and is picked up automatically by Spring Security's
    // default AuthenticationManager configuration together with the
    // PasswordEncoder bean above — no explicit AuthenticationProvider bean needed.

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .headers(headers -> headers.frameOptions(HeadersConfigurer.FrameOptionsConfig::sameOrigin))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/", "/index.html", "/style.css", "/app.js", "/mock-data.js", "/favicon.ico").permitAll()
                .requestMatchers("/h2-console/**").permitAll()
                .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()
                .requestMatchers("/auth/me", "/auth/change-password").authenticated()

                // Students CRUD
                .requestMatchers(HttpMethod.DELETE, "/students/**").hasAnyRole("ADMIN", "SUPER_ADMIN")
                .requestMatchers(HttpMethod.POST, "/students").hasAnyRole("ADMIN", "FACULTY", "SUPER_ADMIN")
                .requestMatchers(HttpMethod.PUT, "/students/**").hasAnyRole("ADMIN", "FACULTY", "SUPER_ADMIN")
                .requestMatchers(HttpMethod.GET, "/students/**").hasAnyRole("ADMIN", "FACULTY", "STUDENT", "SUPER_ADMIN")

                // User/account management — admins only
                .requestMatchers("/users/**").hasAnyRole("ADMIN", "SUPER_ADMIN")

                // Attendance
                .requestMatchers(HttpMethod.GET, "/attendance/me").hasAnyRole("STUDENT", "ADMIN", "SUPER_ADMIN", "FACULTY")
                .requestMatchers(HttpMethod.GET, "/attendance/class").hasAnyRole("FACULTY", "ADMIN", "SUPER_ADMIN")
                .requestMatchers(HttpMethod.GET, "/attendance/student/**").hasAnyRole("FACULTY", "ADMIN", "SUPER_ADMIN")
                .requestMatchers(HttpMethod.POST, "/attendance/**").hasAnyRole("FACULTY", "ADMIN", "SUPER_ADMIN")

                .anyRequest().authenticated()
            )
            .httpBasic(Customizer.withDefaults());

        return http.build();
    }
}
