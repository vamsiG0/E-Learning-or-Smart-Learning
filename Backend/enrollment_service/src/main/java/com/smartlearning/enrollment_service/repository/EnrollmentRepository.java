package com.smartlearning.enrollment_service.repository;

import com.smartlearning.enrollment_service.model.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    List<Enrollment> findByUserId(Long userId);

    List<Enrollment> findByCourseId(Long courseId);
    
    List<Enrollment> findAll();

    @Query("SELECT e.courseTitle, COUNT(e) FROM Enrollment e GROUP BY e.courseTitle ORDER BY COUNT(e) DESC")
    List<Object[]> findCoursePopularity();


    // For admin statistics
    @Query("SELECT e.courseId, COUNT(e) FROM Enrollment e GROUP BY e.courseId")
    List<Object[]> getCoursePopularity();
    
    Optional<Enrollment> findByUserIdAndCourseId(Long userId, Long courseId);}
