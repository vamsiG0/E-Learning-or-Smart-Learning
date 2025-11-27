package com.smartlearning.certificate_service.controller;

import com.smartlearning.certificate_service.model.Certificate;
import com.smartlearning.certificate_service.service.CertificateService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/certificate")
@CrossOrigin
public class CertificateController {

    private final CertificateService service;

    public CertificateController(CertificateService service) {
        this.service = service;
    }

    @GetMapping("/all")
    public ResponseEntity<List<Certificate>> getAllCertificates() {
        return ResponseEntity.ok(service.getAllCertificates());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Certificate>> getByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getCertificatesByUserId(userId));
    }

    @GetMapping("/username/{userName}")
    public ResponseEntity<List<Certificate>> getByUserName(@PathVariable String userName) {
        return ResponseEntity.ok(service.getCertificatesByUserName(userName));
    }

    @GetMapping("/id/{certificateId}")
    public ResponseEntity<Certificate> getById(@PathVariable Long certificateId) {
        return ResponseEntity.ok(service.getCertificateById(certificateId));
    }

    // FIXED route to avoid conflict
    @GetMapping("/enrollment/{enrollmentId}")
    public ResponseEntity<Certificate> getByEnrollmentId(@PathVariable Long enrollmentId) {
        return ResponseEntity.ok(service.getCertificateByEnrollmentId(enrollmentId));
    }
}
