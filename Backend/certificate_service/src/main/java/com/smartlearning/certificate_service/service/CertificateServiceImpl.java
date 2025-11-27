// certificate-service/src/main/java/com/smartlearning/certificate_service/service/CertificateServiceImpl.java
package com.smartlearning.certificate_service.service;

import com.smartlearning.certificate_service.model.Certificate;
import com.smartlearning.certificate_service.repository.CertificateRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CertificateServiceImpl implements CertificateService {

    private final CertificateRepository repository;

    public CertificateServiceImpl(CertificateRepository repository) {
        this.repository = repository;
    }

    @Override
    public List<Certificate> getAllCertificates() {
        return repository.findAll()
                .stream()
                .distinct()
                .toList();  // removes duplicates
    }

    @Override
    public List<Certificate> getCertificatesByUserId(Long userId) {
        return repository.findByUserId(userId);
    }

    @Override
    public List<Certificate> getCertificatesByUserName(String userName) {
        return repository.findByUserName(userName);
    }

    @Override
    public Certificate getCertificateById(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public Certificate getCertificateByEnrollmentId(Long enrollmentId) {
        return repository.findByEnrollmentId(enrollmentId);
    }
}
