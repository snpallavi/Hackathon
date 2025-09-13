package com.hackathon.ACKO.service;


import com.hackathon.ACKO.Model.Question;
import com.hackathon.ACKO.Model.Session;
import com.hackathon.ACKO.Model.Transcript;
import com.hackathon.ACKO.repository.QuestionRepository;
import com.hackathon.ACKO.repository.SessionRepository;
import com.hackathon.ACKO.repository.TranscriptRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final SessionRepository sessionRepository;
    private final TranscriptRepository transcriptRepository;

    public QuestionService(QuestionRepository questionRepository,
                           SessionRepository sessionRepository,
                           TranscriptRepository transcriptRepository) {
        this.questionRepository = questionRepository;
        this.sessionRepository = sessionRepository;
        this.transcriptRepository = transcriptRepository;
    }

    public Question suggestQuestion(Long sessionId, Long transcriptId, String source, String questionText) {
        Optional<Session> sessionOpt = sessionRepository.findById(sessionId);
        Optional<Transcript> transcriptOpt = transcriptRepository.findById(transcriptId);

        if (sessionOpt.isEmpty()) {
            throw new IllegalArgumentException("Session not found with ID: " + sessionId);
        }

        if (transcriptOpt.isEmpty()) {
            throw new IllegalArgumentException("Transcript not found with ID: " + transcriptId);
        }

        Question question = new Question();
        question.setSession(sessionOpt.get());
        question.setTranscript(transcriptOpt.get());
        question.setSource(source); // ONTOLOGY or LLM
        question.setQuestion(questionText);
        question.setStatus("SUGGESTED");
        question.setTimestamp(LocalDateTime.now());

        return questionRepository.save(question);
    }

    public Question updateQuestionStatus(Long questionId, String status) {
        Optional<Question> qOpt = questionRepository.findById(questionId);

        if (qOpt.isEmpty()) {
            throw new IllegalArgumentException("Question not found with ID: " + questionId);
        }

        Question question = qOpt.get();
        question.setStatus(status);
        return questionRepository.save(question);
    }

    public List<Question> getQuestionsBySession(Long sessionId) {
        return questionRepository.findAll()
                .stream()
                .filter(q -> q.getSession().getId().equals(sessionId))
                .toList();
    }
}

