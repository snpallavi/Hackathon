package com.hackathon.ACKO.repository;


import com.hackathon.ACKO.Model.Summary;
import com.hackathon.ACKO.Model.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SummaryRepository extends JpaRepository<Summary, Long> {
    Optional<Summary> findBySession(Session session);
    Optional<Summary> findBySessionId(Long sessionId);
}
