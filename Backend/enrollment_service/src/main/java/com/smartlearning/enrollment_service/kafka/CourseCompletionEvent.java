// enrollment-service/src/main/java/com/smartlearning/enrollment_service/kafka/CourseCompletionEvent.java
package com.smartlearning.enrollment_service.kafka;

public class CourseCompletionEvent {

    private Long userId;
    private Long courseId;
    private Long enrollmentId;
    private String courseTitle;
    private String completionDate;   // ISO string e.g. 2025-11-22T19:55:00
    private String userName;         // name to print on certificate

    public CourseCompletionEvent() {}

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public Long getEnrollmentId() { return enrollmentId; }
    public void setEnrollmentId(Long enrollmentId) { this.enrollmentId = enrollmentId; }

    public String getCourseTitle() { return courseTitle; }
    public void setCourseTitle(String courseTitle) { this.courseTitle = courseTitle; }

    public String getCompletionDate() { return completionDate; }
    public void setCompletionDate(String completionDate) { this.completionDate = completionDate; }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }

    @Override
    public String toString() {
        return "CourseCompletionEvent{" +
                "userId=" + userId +
                ", courseId=" + courseId +
                ", enrollmentId=" + enrollmentId +
                ", courseTitle='" + courseTitle + '\'' +
                ", completionDate='" + completionDate + '\'' +
                ", userName='" + userName + '\'' +
                '}';
    }
}
