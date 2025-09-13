package com.hackathon.ACKO.service;

import com.hackathon.ACKO.Model.Session;
import com.hackathon.ACKO.Model.Transcript;
import com.hackathon.ACKO.repository.SessionRepository;
import com.hackathon.ACKO.repository.TranscriptRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class TranscriptService {

    private final TranscriptRepository transcriptRepository;
    private final SessionRepository sessionRepository;
    private final RestTemplate restTemplate;

    public TranscriptService(TranscriptRepository transcriptRepository,
                             SessionRepository sessionRepository,
                             RestTemplate restTemplate) {
        this.transcriptRepository = transcriptRepository;
        this.sessionRepository = sessionRepository;
        this.restTemplate = restTemplate;
    }

    public Map<String, Object> addTranscript(Long sessionId, String speaker, String text) {
        Optional<Session> sessionOpt = sessionRepository.findById(sessionId);
        if (sessionOpt.isEmpty()) {
            throw new IllegalArgumentException("Session not found with ID: " + sessionId);
        }

        // 1. Save transcript
        Transcript transcript = new Transcript();
        transcript.setSession(sessionOpt.get());
        transcript.setSpeaker(speaker);
        transcript.setText(text);
        transcript.setTimestamp(LocalDateTime.now());
        Transcript savedTranscript = transcriptRepository.save(transcript);

        // 2. Call NLU
        String nluUrl = "http://localhost:8100/extract";
        Map<String, String> nluRequest = Map.of("text", text);
        Map<?, ?> nluResponse = restTemplate.postForObject(nluUrl, nluRequest, Map.class);

        // 3. Call Qgen
        String qgenUrl = "http://localhost:8200/generate";
        Map<String, String> qgenRequest = Map.of("text", text);
        Map<?, ?> qgenResponse = restTemplate.postForObject(qgenUrl, qgenRequest, Map.class);

        // Extract questions if Qgen returns wrapped response
        Object questions = qgenResponse.get("questions");

        // 4. Combine
        Map<String, Object> response = new HashMap<>();
        response.put("transcript", savedTranscript);
        response.put("nlu", nluResponse);
        response.put("questions", questions);

        return response;
    }


    public List<Transcript> getTranscriptsBySession(Long sessionId) {
        return transcriptRepository.findAll()
                .stream()
                .filter(t -> t.getSession().getId().equals(sessionId))
                .toList();
    }
}
