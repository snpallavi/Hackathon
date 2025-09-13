package com.hackathon.ACKO.controller;

import com.hackathon.ACKO.DTO.ApiResponse;
import com.hackathon.ACKO.Model.Session;
import com.hackathon.ACKO.service.SessionService;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/sessions")
public class SessionController {

    private final SessionService sessionService;

    public SessionController(SessionService sessionService) {
        this.sessionService = sessionService;
    }

    // Start a new session
    @PostMapping("/start")
    public ApiResponse<Session> startSession(
            @RequestParam String doctorId,
            @RequestParam String patientId) {
        Session session = sessionService.startSession(doctorId, patientId);
        return ApiResponse.success("Session started successfully", session);
    }

    // End a session
    @PostMapping("/{id}/end")
    public ApiResponse<Session> endSession(@PathVariable Long id) {
        Optional<Session> sessionOpt = sessionService.endSession(id);
        return sessionOpt
                .map(s -> ApiResponse.success("Session ended successfully", s))
                .orElse(ApiResponse.failure("No session found with ID: " + id));
    }
}

