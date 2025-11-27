package com.smartlearning.enrollment_service.service;

import com.smartlearning.enrollment_service.model.Enrollment;
import com.smartlearning.enrollment_service.model.CourseCompletionStatus;

import java.util.List;

public interface EnrollmentService {
    Enrollment enrollUser(Long userId, Long courseId, String courseTitle, String emailId);
    void unenroll(Long enrollmentId);
    List<Enrollment> getMyCourses(Long userId);
    Enrollment updateCourseCompletionStatus(Long userId, Long enrollmentId, CourseCompletionStatus status);
    List<Enrollment> getEnrollmentsByCourseId(Long courseId);
    List<Enrollment> getEnrollmentsByUserId(Long userId);
   List<Enrollment> getAllEnrollments();
    List<Object[]> getCoursePopularity();
}
