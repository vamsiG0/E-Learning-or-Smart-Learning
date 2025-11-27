package com.smartlearning.course.repository;

import com.smartlearning.course.entity.Course;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseRepository extends JpaRepository<Course, Long> 
{
	List<Course> findByTitle(String title);

}

