package com.hackathon.ACKO.controller;


import com.hackathon.ACKO.DTO.TranscriptMessage;
import com.hackathon.ACKO.DTO.QuestionMessage;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class WebSocketController {

    // When frontend sends a message to /app/transcript
    @MessageMapping("/transcript")
    @SendTo("/topic/transcripts")
    public TranscriptMessage handleTranscript(TranscriptMessage message) {
        return message; // simply broadcast to all subscribers
    }

    // When frontend sends a message to /app/question
    @MessageMapping("/question")
    @SendTo("/topic/questions")
    public QuestionMessage handleQuestion(QuestionMessage message) {
        return message; // broadcast question suggestion
    }
}
