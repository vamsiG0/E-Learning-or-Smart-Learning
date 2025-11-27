// enrollment-service/src/main/java/com/smartlearning/enrollment_service/kafka/CertificateEventProducer.java
package com.smartlearning.enrollment_service.kafka;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class CertificateEventProducer {

    private static final String TOPIC = "course.completed";

    private final KafkaTemplate<String, CourseCompletionEvent> kafkaTemplate;

    public CertificateEventProducer(KafkaTemplate<String, CourseCompletionEvent> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void sendCourseCompletedEvent(CourseCompletionEvent event) {
        kafkaTemplate.send(TOPIC, String.valueOf(event.getEnrollmentId()), event);
        System.out.println("[EnrollmentService] Published course.completed event: " + event);
    }
}
