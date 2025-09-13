package com.hackathon.ACKO.controller;

import com.hackathon.ACKO.DTO.ApiResponse;
import com.hackathon.ACKO.Model.Question;
import com.hackathon.ACKO.service.QuestionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    private final QuestionService questionService;

    public QuestionController(QuestionService questionService) {
        this.questionService = questionService;
    }

    @PostMapping("/{sessionId}/{transcriptId}")
    public ApiResponse<Question> suggestQuestion(
            @PathVariable Long sessionId,
            @PathVariable Long transcriptId,
            @RequestParam String source,
            @RequestParam String text) {
        Question q = questionService.suggestQuestion(sessionId, transcriptId, source, text);
        return ApiResponse.success("Question suggested", q);
    }

    @PutMapping("/{id}/status")
    public ApiResponse<Question> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        Question q = questionService.updateQuestionStatus(id, status);
        return ApiResponse.success("Question status updated", q);
    }

    @GetMapping("/{sessionId}")
    public ApiResponse<List<Question>> getQuestions(@PathVariable Long sessionId) {
        List<Question> questions = questionService.getQuestionsBySession(sessionId);
        return ApiResponse.success("Fetched questions", questions);
    }
}

