package com.smartlearning.user.controller;

import com.smartlearning.user.dto.SignupRequest;
import com.smartlearning.user.dto.LoginRequest;
import com.smartlearning.user.dto.AuthResponse;
import com.smartlearning.user.dto.UpdateUserRequest;
import com.smartlearning.user.entity.User;
import com.smartlearning.user.security.JwtUtil;
import com.smartlearning.user.service.UserService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@CrossOrigin
@RestController
@RequestMapping("/api")
public class AuthUserController {

    private final UserService userService;
    private final AuthenticationManager authManager;
    private final JwtUtil jwtUtil;

    public AuthUserController(UserService userService,
                              AuthenticationManager authManager,
                              JwtUtil jwtUtil) {
        this.userService = userService;
        this.authManager = authManager;
        this.jwtUtil = jwtUtil;
    }

    // ⬇⬇⬇ SIGNUP ENDPOINT (USER + ADMIN) ⬇⬇⬇
    @PostMapping("/auth/signup")
    public ResponseEntity<?> signup(@Valid @RequestBody SignupRequest req) {
        try {
            User savedUser = userService.registerUser(req);
            return new ResponseEntity<>(savedUser, HttpStatus.CREATED);

        } catch (IllegalStateException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.CONFLICT);
        }
    }

    // ⬇⬇⬇ LOGIN ENDPOINT (generates JWT) ⬇⬇⬇
    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest req) {
        try {
            Authentication auth = authManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            req.getEmail(), req.getPassword()
                    )
            );

            UserDetails principal = (UserDetails) auth.getPrincipal();
            User user = userService.findByEmail(principal.getUsername());

            // Generate JWT token
            String token = jwtUtil.generateToken(user.getEmail(), user.getRole());

            // Return AuthResponse
            AuthResponse resp = new AuthResponse(token, user.getRole());

            return new ResponseEntity<>(resp, HttpStatus.OK);

        } catch (BadCredentialsException ex) {
            return new ResponseEntity<>("Invalid Email or Password", HttpStatus.UNAUTHORIZED);
        }
    }

    // ⬇⬇⬇ GET LOGGED-IN USER PROFILE ⬇⬇⬇
    @GetMapping("/users/me")
    public ResponseEntity<?> getMyProfile(@AuthenticationPrincipal UserDetails userDetails) {

        if (userDetails == null) {
            return new ResponseEntity<>("User Not Authenticated", HttpStatus.UNAUTHORIZED);
        }

        try {
            User user = userService.findByEmail(userDetails.getUsername());
            return new ResponseEntity<>(user, HttpStatus.OK);

        } catch (Exception e) {
            return new ResponseEntity<>("Unable to fetch profile", HttpStatus.BAD_REQUEST);
        }
    }

    // ⬇⬇⬇ UPDATE PROFILE (USER + ADMIN) ⬇⬇⬇
    @PutMapping("/users/update")
    public ResponseEntity<?> updateMyProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody UpdateUserRequest req) {

        if (userDetails == null) {
            return new ResponseEntity<>("User Not Authenticated", HttpStatus.UNAUTHORIZED);
        }

        try {
            User updated = userService.updateUser(userDetails.getUsername(), req);
            return new ResponseEntity<>(updated, HttpStatus.OK);

        } catch (IllegalArgumentException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);

        } catch (Exception e) {
            return new ResponseEntity<>("Something went wrong", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
