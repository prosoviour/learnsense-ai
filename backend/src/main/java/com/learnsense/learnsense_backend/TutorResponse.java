package com.learnsense.learnsense_backend;

public record TutorResponse(
    String answer,
    String emotion,
    String tutorMode,
    String reasoning
) {}