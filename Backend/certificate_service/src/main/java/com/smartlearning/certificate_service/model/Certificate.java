// certificate-service/src/main/java/com/smartlearning/certificate_service/model/Certificate.java
package com.smartlearning.certificate_service.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "certificates")
public class Certificate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long certificateId;

    private Long userId;
    private Long courseId;
    private Long enrollmentId;

    private String courseTitle;
    private String userName;

    private LocalDateTime issuedAt;

    public Certificate() {}

    public Long getCertificateId() { return certificateId; }
    public void setCertificateId(Long certificateId) { this.certificateId = certificateId; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public Long getEnrollmentId() { return enrollmentId; }
    public void setEnrollmentId(Long enrollmentId) { this.enrollmentId = enrollmentId; }

    public String getCourseTitle() { return courseTitle; }
    public void setCourseTitle(String courseTitle) { this.courseTitle = courseTitle; }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }

    public LocalDateTime getIssuedAt() { return issuedAt; }
    public void setIssuedAt(LocalDateTime issuedAt) { this.issuedAt = issuedAt; }

    @Override
    public String toString() {
        return "Certificate{" +
                "certificateId=" + certificateId +
                ", userId=" + userId +
                ", courseId=" + courseId +
                ", enrollmentId=" + enrollmentId +
                ", courseTitle='" + courseTitle + '\'' +
                ", userName='" + userName + '\'' +
                ", issuedAt=" + issuedAt +
                '}';
    }
}
