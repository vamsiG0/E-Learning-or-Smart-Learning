package com.smartlearning.course.entity;

	

	import jakarta.persistence.*;
	import java.util.List;

	@Entity
	@Table(name = "courses")
	public class Course 
	{

	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;

	    private String title;
	    private String instructor;
	    private String description;
	    private String difficulty;

	    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL, orphanRemoval = true)
	    private List<Lesson> lessons;

	    public Course() {}

	    public Course(Long id, String title, String instructor, String description, String difficulty, List<Lesson> lessons) {
	        this.id = id;
	        this.title = title;
	        this.instructor = instructor;
	        this.description = description;
	        this.difficulty = difficulty;
	        this.lessons = lessons;
	    }

	    // Getters & Setters
	    public Long getId() { return id; }
	    public void setId(Long id) { this.id = id; }

	    public String getTitle() { return title; }
	    public void setTitle(String title) { this.title = title; }

	    public String getInstructor() { return instructor; }
	    public void setInstructor(String instructor) { this.instructor = instructor; }

	    public String getDescription() { return description; }
	    public void setDescription(String description) { this.description = description; }

	    public String getDifficulty() { return difficulty; }
	    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

	    public List<Lesson> getLessons() { return lessons; }
	    public void setLessons(List<Lesson> lessons) { this.lessons = lessons; }
	}
