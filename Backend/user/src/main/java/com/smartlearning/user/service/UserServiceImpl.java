package com.smartlearning.user.service;

import com.smartlearning.user.dto.SignupRequest;
import com.smartlearning.user.dto.UpdateUserRequest;
import com.smartlearning.user.entity.User;
import com.smartlearning.user.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository repo;
    
    private final PasswordEncoder encoder;

    public UserServiceImpl(UserRepository repo, PasswordEncoder encoder) {
        this.repo = repo;
        this.encoder = encoder;
    }

    

    @Override
    public User registerUser(SignupRequest req) {

        if (repo.findByEmail(req.getEmail()).isPresent()) {
            throw new IllegalStateException("Email already in use");
        }

        User user = new User();
        user.setName(req.getName());
        user.setEmail(req.getEmail());
        user.setPassword(encoder.encode(req.getPassword()));
        user.setRole(req.getRole().toUpperCase()); // enforce ADMIN or USER


        return repo.save(user);
    }

    @Override
    public User findByEmail(String email) {
        return repo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @Override
    public User updateUser(String emailFromToken, UpdateUserRequest req) {

        User user = repo.findByEmail(emailFromToken)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (req.getName() != null) user.setName(req.getName());
        if (req.getEmail() != null) user.setEmail(req.getEmail());
        if (req.getPassword() != null) user.setPassword(encoder.encode(req.getPassword()));


        return repo.save(user);
    }
}
