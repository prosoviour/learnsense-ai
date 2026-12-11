package com.learnsense.learnsense_backend;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class TutorController {

    private final GeminiService geminiService;

    public TutorController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping("/tutor")
    public TutorResponse tutorResponse(
            @RequestBody TutorRequest request) {

        return geminiService.generateResponse(
            request.question(),
            request.topic(),
            request.history(),
            request.correctedEmotion(),
            request.studentName()
        );
    }
}