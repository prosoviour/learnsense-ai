package com.learnsense.learnsense_backend;

import java.util.List;

public record TutorRequest(
    String question,
    String emotion,
    String topic,
    List<ChatMessage> history,
    String correctedEmotion,
    String studentName
) {
    public record ChatMessage(
        String sender,
        String text
    ) {}
}