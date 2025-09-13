package com.hackathon.ACKO.repository;


import com.hackathon.ACKO.Model.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SessionRepository extends JpaRepository<Session, Long> {
    List<Session> findByDoctorId(String doctorId);
    List<Session> findByPatientId(String patientId);
    List<Session> findByStatus(String status); // ACTIVE or COMPLETED
}
