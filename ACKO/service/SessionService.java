package com.hackathon.ACKO.service;


import com.hackathon.ACKO.Model.Session;
import com.hackathon.ACKO.repository.SessionRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class SessionService {
    private final SessionRepository sessionRepository;

    public SessionService(SessionRepository sessionRepository) {
        this.sessionRepository = sessionRepository;
    }

    public Session startSession(String doctorId, String patientId) {
        Session session = new Session();
        session.setDoctorId(doctorId);
        session.setPatientId(patientId);
        session.setStartTime(LocalDateTime.now());
        session.setStatus("ACTIVE");
        return sessionRepository.save(session);
    }

    public Optional<Session> endSession(Long id) {
        Optional<Session> sessionOpt = sessionRepository.findById(id);
        sessionOpt.ifPresent(session -> {
            session.setEndTime(LocalDateTime.now());
            session.setStatus("COMPLETED");
            sessionRepository.save(session);
        });
        return sessionOpt;
    }
}

