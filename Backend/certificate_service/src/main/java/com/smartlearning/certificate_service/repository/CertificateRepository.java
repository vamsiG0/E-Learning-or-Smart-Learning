package com.smartlearning.certificate_service.repository;

import com.smartlearning.certificate_service.model.Certificate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CertificateRepository extends JpaRepository<Certificate, Long> {

    // Get all certificates for a user
    List<Certificate> findByUserId(Long userId);

    // Get all certificates by username
    List<Certificate> findByUserName(String userName);

    // UNIQUE: Only ONE certificate is allowed per enrollment
    Certificate findByEnrollmentId(Long enrollmentId);
}
