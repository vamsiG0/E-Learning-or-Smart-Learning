package com.smartlearning.enrollment_service.exception;

public class BadRequestException extends RuntimeException{
	public BadRequestException(String message) {
        super(message);
    }
}
