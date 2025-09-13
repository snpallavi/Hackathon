package com.hackathon.ACKO.service;


import com.hackathon.ACKO.Model.Session;
import com.hackathon.ACKO.Model.Summary;
import com.hackathon.ACKO.repository.SessionRepository;
import com.hackathon.ACKO.repository.SummaryRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.stereotype.Service;

@Service
public class SummaryService {

    public String generateSummary(Long sessionId) {
        // TODO: fetch transcripts, call NLU/LLM service, build summary
        return "This is a dummy summary for session " + sessionId;
    }

    public String getSummary(Long sessionId) {
        // TODO: fetch stored summary from DB
        return "Previously saved summary for session " + sessionId;
    }
}


