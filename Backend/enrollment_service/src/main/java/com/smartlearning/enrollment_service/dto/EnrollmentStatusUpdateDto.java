package com.smartlearning.enrollment_service.dto;

import com.smartlearning.enrollment_service.model.CourseCompletionStatus;

public class EnrollmentStatusUpdateDto {
	private CourseCompletionStatus status;

	public EnrollmentStatusUpdateDto() {

	}

	public CourseCompletionStatus getStatus() { 
		return status; 
	}
	public void setStatus(CourseCompletionStatus status) { 
		this.status = status;
	}
}
