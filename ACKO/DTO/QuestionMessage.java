package com.hackathon.ACKO.DTO;

public class QuestionMessage {
    private String source;    // ONTOLOGY or LLM
    private String question;
    private String status;    // SUGGESTED, ACCEPTED, REJECTED

    // Constructors
    public QuestionMessage() {}
    public QuestionMessage(String source, String question, String status) {
        this.source = source;
        this.question = question;
        this.status = status;
    }

    // Getters & Setters
    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}

