// certificate-service/src/main/java/com/smartlearning/certificate_service/service/CertificateService.java
package com.smartlearning.certificate_service.service;

import com.smartlearning.certificate_service.model.Certificate;

import java.util.List;

public interface CertificateService {
    List<Certificate> getAllCertificates();
    List<Certificate> getCertificatesByUserId(Long userId);
    List<Certificate> getCertificatesByUserName(String userName);
    Certificate getCertificateById(Long id);
    Certificate getCertificateByEnrollmentId(Long enrollmentId); // FIXED
}
