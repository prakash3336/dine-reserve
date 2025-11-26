package com.example.demo.service;

import com.example.demo.dto.UserDTO;
import com.example.demo.mapper.UserMapper;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;
    import java.util.Optional;
    import java.util.stream.Collectors;

@Service
public class UserService implements UserDetailsService {

    private static final Logger logger = LoggerFactory.getLogger(UserService.class);

    private static final List<String> VALID_ROLES = Arrays.asList("CUSTOMER", "OWNER", "ADMIN");

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        logger.debug("Loading user by email: {}", email);
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        return org.springframework.security.core.userdetails.User.builder()
                .username(user.getEmail())
                .password(user.getPassword())
                .authorities("ROLE_" + user.getRole())   
                .build();
    }

    public UserDTO registerUser(UserDTO userDTO) {
        logger.debug("Registering user with email: {}", userDTO.getEmail());

        if (userRepository.findByEmail(userDTO.getEmail()).isPresent()) {
            logger.warn("Email already exists: {}", userDTO.getEmail());
            throw new IllegalArgumentException("Email already exists");
        }

        String role = (userDTO.getRole() != null && VALID_ROLES.contains(userDTO.getRole().toUpperCase()))
                ? userDTO.getRole().toUpperCase()
                : "CUSTOMER";

        User user = UserMapper.toEntity(userDTO);
        user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
        user.setRole(role);

        User savedUser = userRepository.save(user);
        UserDTO savedUserDTO = UserMapper.toDTO(savedUser);
        savedUserDTO.setPassword(null);
        return savedUserDTO;
    }

    public List<UserDTO> getAllUsers() {
        logger.debug("Fetching all users");
        return userRepository.findAll().stream()
                .map(user -> {
                    UserDTO dto = UserMapper.toDTO(user);
                    dto.setPassword(null);
                    return dto;
                })
                .collect(Collectors.toList());
    }

    public Optional<UserDTO> getUserById(Long id) {
        logger.debug("Fetching user with id: {}", id);
        return userRepository.findById(id)
                .map(user -> {
                    UserDTO dto = UserMapper.toDTO(user);
                    dto.setPassword(null);
                    return dto;
                });
    }

    @Transactional
    public Optional<UserDTO> updateUser(Long id, UserDTO userDTO) {
        logger.debug("Updating user with id: {}", id);
        return userRepository.findById(id).map(user -> {
            user.setName(userDTO.getName());
            user.setEmail(userDTO.getEmail());

            if (userDTO.getPassword() != null && !userDTO.getPassword().isEmpty()) {
                user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
            }
            if (userDTO.getRole() != null && VALID_ROLES.contains(userDTO.getRole().toUpperCase())) {
                user.setRole(userDTO.getRole().toUpperCase());
            }
            user.setPhoneNumber(userDTO.getPhoneNumber());

            User updatedUser = userRepository.save(user);
            UserDTO updatedUserDTO = UserMapper.toDTO(updatedUser);
            updatedUserDTO.setPassword(null);
            return updatedUserDTO;
        });
    }

    @Transactional
    public boolean deleteUser(Long id) {
        logger.debug("Deleting user with id: {}", id);
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public Optional<User> findByEmail(String email) {
        logger.debug("Finding user by email: {}", email);
        return userRepository.findByEmail(email);
    }

    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }
}