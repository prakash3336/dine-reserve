package com.example.demo.controller;

import com.example.demo.dto.LoginDTO;
import com.example.demo.dto.UserDTO;
import com.example.demo.model.User;
import com.example.demo.service.UserService;
import com.example.demo.security.JwtUtil;
import com.example.demo.mapper.UserMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")  
public class AuthController {

    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    // CUSTOMER Registration
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody UserDTO userDTO) {
        logger.debug("Registering user: {}", userDTO.getEmail());
        try {
            userDTO.setRole("CUSTOMER");
            UserDTO createdUser = userService.registerUser(userDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdUser);
        } catch (RuntimeException e) {
            logger.error("Registration failed for email {}: {}", userDTO.getEmail(), e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error registering user: " + e.getMessage());
        }
    }

    // OWNER Registration (Admin only)
    @PostMapping("/register-owner")
    // @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> registerOwner(@Valid @RequestBody UserDTO userDTO) {
        logger.debug("Registering OWNER user: {}", userDTO.getEmail());
        try {
            userDTO.setRole("OWNER");
            UserDTO createdUser = userService.registerUser(userDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdUser);
        } catch (RuntimeException e) {
            logger.error("Owner registration failed for email {}: {}", userDTO.getEmail(), e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error registering owner: " + e.getMessage());
        }
    }

    // ADMIN Registration (Admin only)
    @PostMapping("/register-admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> registerAdmin(@Valid @RequestBody UserDTO userDTO) {
        logger.debug("Registering ADMIN user: {}", userDTO.getEmail());
        try {
            userDTO.setRole("ADMIN");
            UserDTO createdUser = userService.registerUser(userDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdUser);
        } catch (RuntimeException e) {
            logger.error("Admin registration failed for email {}: {}", userDTO.getEmail(), e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error registering admin: " + e.getMessage());
        }
    }

    // LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@Valid @RequestBody LoginDTO loginDTO) {
        logger.debug("Logging in user: {}", loginDTO.getEmail());
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginDTO.getEmail(), loginDTO.getPassword()
                    )
            );

            String email = authentication.getName();
            User user = userService.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            String token = jwtUtil.generateToken(user.getEmail(), user.getRole());

            UserDTO userResponse = UserMapper.toDTO(user);
            userResponse.setPassword(null);

            return ResponseEntity.ok(new LoginResponse(userResponse, token));
        } catch (Exception e) {
            logger.error("Login failed for email {}: {}", loginDTO.getEmail(), e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }

    // Response for login
    private static class LoginResponse {
        private final UserDTO user;
        private final String token;

        public LoginResponse(UserDTO user, String token) {
            this.user = user;
            this.token = token;
        }

        public UserDTO getUser() { return user; }
        public String getToken() { return token; }
    }
}