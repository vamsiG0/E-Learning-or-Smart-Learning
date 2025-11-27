package com.smartlearning.user.security;

import com.smartlearning.user.entity.User;
import com.smartlearning.user.repository.UserRepository;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository repo;

    public CustomUserDetailsService(UserRepository repo) {
        this.repo = repo;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {

        User user = repo.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));

        // NORMALIZE roles correctly: "user" -> USER, "admin" -> ADMIN
        String role = user.getRole().toUpperCase();


        return org.springframework.security.core.userdetails.User
                .withUsername(user.getEmail())
                .password(user.getPassword())
                .roles(role)     // produces ROLE_USER or ROLE_ADMIN automatically
                .build();
    }
}
