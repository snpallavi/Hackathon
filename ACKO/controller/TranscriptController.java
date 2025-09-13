package com.hackathon.ACKO.controller;

import com.hackathon.ACKO.DTO.ApiResponse;
import com.hackathon.ACKO.Model.Transcript;
import com.hackathon.ACKO.service.TranscriptService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/transcripts")
public class TranscriptController {

    private final TranscriptService transcriptService;

    public TranscriptController(TranscriptService transcriptService) {
        this.transcriptService = transcriptService;
    }

    // Add transcript and enrich with NLU + Qgen
    @PostMapping("/{sessionId}")
    public ApiResponse<Map<String, Object>> addTranscript(
            @PathVariable Long sessionId,
            @RequestParam String speaker,
            @RequestParam String text) {

        Map<String, Object> enrichedResponse = transcriptService.addTranscript(sessionId, speaker, text);
        return ApiResponse.success("Transcript added successfully", enrichedResponse);
    }

    // Fetch all transcripts for a session
    @GetMapping("/{sessionId}")
    public ApiResponse<List<Transcript>> getTranscripts(@PathVariable Long sessionId) {
        List<Transcript> transcripts = transcriptService.getTranscriptsBySession(sessionId);
        return ApiResponse.success("Fetched transcripts", transcripts);
    }
}
