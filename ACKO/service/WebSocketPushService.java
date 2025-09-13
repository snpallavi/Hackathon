package com.hackathon.ACKO.service;

import com.hackathon.ACKO.DTO.TranscriptMessage;
import com.hackathon.ACKO.DTO.QuestionMessage;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class WebSocketPushService {

    private final SimpMessagingTemplate messagingTemplate;

    public WebSocketPushService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    // Push transcript updates to React UI
    public void pushTranscript(String speaker, String text) {
        TranscriptMessage msg = new TranscriptMessage();
        msg.setSpeaker(speaker);
        msg.setText(text);
        messagingTemplate.convertAndSend("/topic/transcripts", msg);
    }

    // Push reflexive question suggestions to React UI
    public void pushQuestion(String source, String question, String status) {
        QuestionMessage msg = new QuestionMessage();
        msg.setSource(source);
        msg.setQuestion(question);
        msg.setStatus(status);
        messagingTemplate.convertAndSend("/topic/questions", msg);
    }
}
