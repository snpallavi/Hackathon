package com.hackathon.ACKO.DTO;


public class TranscriptMessage {
    private String speaker;   // DOCTOR or PATIENT
    private String text;

    // Constructors
    public TranscriptMessage() {}
    public TranscriptMessage(String speaker, String text) {
        this.speaker = speaker;
        this.text = text;
    }

    // Getters & Setters
    public String getSpeaker() { return speaker; }
    public void setSpeaker(String speaker) { this.speaker = speaker; }

    public String getText() { return text; }
    public void setText(String text) { this.text = text; }
}
