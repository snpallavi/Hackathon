package com.hackathon.ACKO.repository;


import com.hackathon.ACKO.Model.Transcript;
import com.hackathon.ACKO.Model.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TranscriptRepository extends JpaRepository<Transcript, Long> {
    List<Transcript> findBySession(Session session);
    List<Transcript> findBySessionId(Long sessionId);
}
