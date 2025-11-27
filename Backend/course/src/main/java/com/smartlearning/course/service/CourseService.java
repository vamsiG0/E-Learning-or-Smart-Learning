package com.smartlearning.course.service;

import com.smartlearning.course.dto.CourseDTO;
import java.util.List;

public interface CourseService {
    CourseDTO createCourse(CourseDTO dto);
    CourseDTO updateCourse(Long id, CourseDTO dto);
    CourseDTO getCourse(Long id);
    List<CourseDTO> getAllCourses();
    void deleteCourse(Long id);

    // UPDATED: return list instead of single object
    List<CourseDTO> getCoursesByTitle(String title);
}
