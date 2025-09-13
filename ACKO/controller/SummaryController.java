package com.hackathon.ACKO.controller;


import com.hackathon.ACKO.DTO.ApiResponse;
import com.hackathon.ACKO.Model.Summary;
import com.hackathon.ACKO.service.SummaryService;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/sessions")
public class SummaryController {

    private final SummaryService summaryService;

    public SummaryController(SummaryService summaryService) {
        this.summaryService = summaryService;
    }

    // Generate a summary for a given session
    @PostMapping("/{sessionId}/summary")
    public ApiResponse<String> generateSummary(@PathVariable Long sessionId) {
        String summary = summaryService.generateSummary(sessionId);
        return ApiResponse.success("Summary generated successfully", summary);
    }

    // Fetch existing summary
    @GetMapping("/{sessionId}/summary")
    public ApiResponse<String> getSummary(@PathVariable Long sessionId) {
        String summary = summaryService.getSummary(sessionId);
        return ApiResponse.success("Fetched summary successfully", summary);
    }
}
