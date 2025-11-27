package com.smartlearning.enrollment_service.controller;

import com.smartlearning.enrollment_service.dto.EnrollmentRequestDto;
import com.smartlearning.enrollment_service.model.CourseCompletionStatus;
import com.smartlearning.enrollment_service.model.Enrollment;
import com.smartlearning.enrollment_service.service.EnrollmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/enrollment")
public class EnrollmentController {

    private final EnrollmentService service;

    public EnrollmentController(EnrollmentService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Enrollment> enroll(@RequestBody EnrollmentRequestDto dto) {
        Enrollment saved = service.enrollUser(dto.getUserId(), dto.getCourseId(), dto.getCourseTitle(),dto.getUserName()); //dto.getEmailId()
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{enrollmentId}")
    public ResponseEntity<Void> unenroll(@PathVariable Long enrollmentId) {
        service.unenroll(enrollmentId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/mycourses/{userId}")
    public ResponseEntity<List<Enrollment>> getMyCourses(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getMyCourses(userId));
    }

    @PutMapping("/update/{userId}/{enrollmentId}/{status}")
    public ResponseEntity<Enrollment> updateStatus(
            @PathVariable Long userId,
            @PathVariable Long enrollmentId,
            @PathVariable String status) {

        CourseCompletionStatus s = CourseCompletionStatus.valueOf(status.toUpperCase());
        Enrollment updated = service.updateCourseCompletionStatus(userId, enrollmentId, s);
        return ResponseEntity.ok(updated);
    }
    
    @GetMapping("/all")
    public ResponseEntity<List<Enrollment>> getAll() {
        return ResponseEntity.ok(service.getAllEnrollments());
    }


    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<Enrollment>> findByCourse(@PathVariable Long courseId) {
        return ResponseEntity.ok(service.getEnrollmentsByCourseId(courseId));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Enrollment>> findByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getEnrollmentsByUserId(userId));
    }

    @GetMapping("/popularity")
    public ResponseEntity<List<Object[]>> popularity() {
        return ResponseEntity.ok(service.getCoursePopularity());
    }
}
