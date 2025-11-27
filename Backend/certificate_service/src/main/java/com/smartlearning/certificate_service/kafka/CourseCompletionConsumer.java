package com.smartlearning.certificate_service.kafka;

import com.smartlearning.certificate_service.model.Certificate;
import com.smartlearning.certificate_service.repository.CertificateRepository;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class CourseCompletionConsumer {

    private final CertificateRepository repository;

    public CourseCompletionConsumer(CertificateRepository repository) {
        this.repository = repository;
    }

    @KafkaListener(
            topics = "course.completed",
            groupId = "certificate-group",
            containerFactory = "kafkaListenerContainerFactory"
    )
    public void consume(CourseCompletionEvent event) {

        System.out.println("[CertificateService] Received event: " + event);

        if (event == null) {
            System.out.println("[CertificateService] Event is null, skipping.");
            return;
        }

        if (event.getEnrollmentId() == null) {
            System.out.println("[CertificateService] EnrollmentId is null, skipping.");
            return;
        }

        Long enrollmentId = event.getEnrollmentId();

        //  Prevent duplicate certificate creation
        Certificate existing = repository.findByEnrollmentId(enrollmentId);
        if (existing != null) {
            System.out.println(
                "[CertificateService] SKIPPED — Certificate already exists for enrollmentId = " 
                + enrollmentId
            );
            return;
        }

        //  Create NEW certificate only if not exists
        Certificate cert = new Certificate();
        cert.setUserId(event.getUserId());
        cert.setCourseId(event.getCourseId());
        cert.setEnrollmentId(enrollmentId);
        cert.setCourseTitle(event.getCourseTitle());
        cert.setUserName(event.getUserName());
        cert.setIssuedAt(LocalDateTime.now());

        repository.save(cert);

        System.out.println(
            "[CertificateService] SUCCESS — Certificate created for enrollmentId = " 
            + enrollmentId
        );
    }
}
