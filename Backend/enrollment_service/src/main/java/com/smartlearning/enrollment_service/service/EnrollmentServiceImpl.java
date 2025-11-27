package com.smartlearning.enrollment_service.service;

import com.smartlearning.enrollment_service.kafka.CertificateEventProducer;
import com.smartlearning.enrollment_service.kafka.CourseCompletionEvent;
import com.smartlearning.enrollment_service.model.CourseCompletionStatus;
import com.smartlearning.enrollment_service.model.Enrollment;
import com.smartlearning.enrollment_service.repository.EnrollmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class EnrollmentServiceImpl implements EnrollmentService {

    private final EnrollmentRepository repository;
    private final CertificateEventProducer producer;

    public EnrollmentServiceImpl(EnrollmentRepository repository,
                                 CertificateEventProducer producer) {
        this.repository = repository;
        this.producer = producer;
    }

    @Override
    public Enrollment enrollUser(Long userId, Long courseId, String courseTitle, String userName) {

        //  Prevent duplicate enrollment
        return repository.findByUserIdAndCourseId(userId, courseId)
                .orElseGet(() -> {

                    // Create new enrollment
                    Enrollment e = new Enrollment();
                    e.setUserId(userId);
                    e.setCourseId(courseId);
                    e.setCourseTitle(courseTitle);
                    e.setUserName(userName);
                    e.setCourseCompletionStatus(CourseCompletionStatus.IN_PROGRESS);
                    e.setEnrolledAt(LocalDateTime.now());

                    return repository.save(e);
                });
    }

    @Override
    public void unenroll(Long enrollmentId) {
        repository.deleteById(enrollmentId);
    }

    @Override
    public List<Enrollment> getMyCourses(Long userId) {
        return repository.findByUserId(userId);
    }

    @Override
    public Enrollment updateCourseCompletionStatus(Long userId, Long enrollmentId, CourseCompletionStatus status) {

        Enrollment e = repository.findById(enrollmentId)
                .orElseThrow(() -> new RuntimeException("Enrollment not found"));

        if (!e.getUserId().equals(userId)) {
            throw new RuntimeException("User mismatch");
        }

        e.setCourseCompletionStatus(status);

        if (status == CourseCompletionStatus.COMPLETED) {
            e.setCompletionDate(LocalDateTime.now());

            CourseCompletionEvent event = new CourseCompletionEvent();
            event.setUserId(e.getUserId());
            event.setCourseId(e.getCourseId());
            event.setEnrollmentId(e.getEnrollmentId());
            event.setCourseTitle(e.getCourseTitle());
            event.setCompletionDate(e.getCompletionDate().toString());
            event.setUserName(e.getUserName());

            producer.sendCourseCompletedEvent(event);
        }

        return repository.save(e);
    }

    @Override
    public List<Enrollment> getEnrollmentsByCourseId(Long courseId) {
        return repository.findByCourseId(courseId);
    }

    
    @Override
    public List<Enrollment> getAllEnrollments() {
        return repository.findAll();
    }
    @Override
    public List<Enrollment> getEnrollmentsByUserId(Long userId) {
        return repository.findByUserId(userId);
    }

    @Override
    public List<Object[]> getCoursePopularity() {
        return repository.getCoursePopularity();
    }
}
