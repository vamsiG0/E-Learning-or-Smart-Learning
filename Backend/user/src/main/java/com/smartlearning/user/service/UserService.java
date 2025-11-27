package com.smartlearning.user.service;

import com.smartlearning.user.dto.SignupRequest;
import com.smartlearning.user.dto.UpdateUserRequest;
import com.smartlearning.user.entity.User;

public interface UserService {

    User registerUser(SignupRequest req);

    User findByEmail(String email);

    User updateUser(String emailFromToken, UpdateUserRequest req);
}
