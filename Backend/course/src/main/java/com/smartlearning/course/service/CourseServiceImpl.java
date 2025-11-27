package com.smartlearning.course.service;

import com.smartlearning.course.dto.CourseDTO;
import com.smartlearning.course.dto.LessonDTO;
import com.smartlearning.course.entity.Course;
import com.smartlearning.course.entity.Lesson;
import com.smartlearning.course.exception.ResourceNotFoundException;
import com.smartlearning.course.repository.CourseRepository;
import com.smartlearning.course.repository.LessonRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CourseServiceImpl implements CourseService {

    private final CourseRepository courseRepo;
    private final LessonRepository lessonRepo;

    public CourseServiceImpl(CourseRepository courseRepo, LessonRepository lessonRepo) {
        this.courseRepo = courseRepo;
        this.lessonRepo = lessonRepo;
    }

    @Override
    public CourseDTO createCourse(CourseDTO dto) {
        Course course = mapToEntity(dto);
        course = courseRepo.save(course);
        return mapToDTO(course);
    }

    @Override
    public CourseDTO updateCourse(Long id, CourseDTO dto) {
        Course course = courseRepo.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        course.setTitle(dto.getTitle());
        course.setInstructor(dto.getInstructor());
        course.setDescription(dto.getDescription());
        course.setDifficulty(dto.getDifficulty());

        course.getLessons().clear();

        if (dto.getLessons() != null) {
            for (LessonDTO l : dto.getLessons()) {
                Lesson lesson = new Lesson();
                lesson.setTitle(l.getTitle());
                lesson.setContent(l.getContent());
                lesson.setCourse(course);
                course.getLessons().add(lesson);
            }
        }

        courseRepo.save(course);
        return mapToDTO(course);
    }

    @Override
    public CourseDTO getCourse(Long id) {
        Course course = courseRepo.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Course not found"));
        return mapToDTO(course);
    }

    @Override
    public List<CourseDTO> getAllCourses() {
        return courseRepo.findAll().stream()
            .map(this::mapToDTO)
            .collect(Collectors.toList());
    }

    @Override
    public void deleteCourse(Long id) {
        Course course = courseRepo.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Course not found"));
        courseRepo.delete(course);
    }
    @Override
    public List<CourseDTO> getCoursesByTitle(String title) {

        List<Course> courses = courseRepo.findByTitle(title);

        if (courses.isEmpty()) {
            throw new ResourceNotFoundException("No courses found with title: " + title);
        }

        return courses.stream()
                .map(this::mapToDTO)
                .toList();
    }


    private CourseDTO mapToDTO(Course course) {
        CourseDTO dto = new CourseDTO();

        dto.setId(course.getId());
        dto.setTitle(course.getTitle());
        dto.setInstructor(course.getInstructor());
        dto.setDescription(course.getDescription());
        dto.setDifficulty(course.getDifficulty());

        if (course.getLessons() != null) {
            List<LessonDTO> lessonDTOs = course.getLessons().stream()
                .map(l -> {
                    LessonDTO ld = new LessonDTO();
                    ld.setId(l.getId());
                    ld.setTitle(l.getTitle());
                    ld.setContent(l.getContent());
                    return ld;
                })
                .collect(Collectors.toList());

            dto.setLessons(lessonDTOs);
        }

        return dto;
    }

    private Course mapToEntity(CourseDTO dto) {
        Course course = new Course();

        course.setTitle(dto.getTitle());
        course.setInstructor(dto.getInstructor());
        course.setDescription(dto.getDescription());
        course.setDifficulty(dto.getDifficulty());

        if (dto.getLessons() != null) {
            List<Lesson> lessonList = dto.getLessons().stream()
                .map(l -> {
                    Lesson lesson = new Lesson();
                    lesson.setTitle(l.getTitle());
                    lesson.setContent(l.getContent());
                    lesson.setCourse(course);
                    return lesson;
                })
                .collect(Collectors.toList());

            course.setLessons(lessonList);
        }

        return course;
    }
}
