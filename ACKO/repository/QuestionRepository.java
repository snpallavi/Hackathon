package com.hackathon.ACKO.repository;


import com.hackathon.ACKO.Model.Question;
import com.hackathon.ACKO.Model.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {
    List<Question> findBySession(Session session);
    List<Question> findBySessionId(Long sessionId);
    List<Question> findByStatus(String status); // SUGGESTED, ACCEPTED, REJECTED
}

