package com.quizforge.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class QuizController {

    private static final String GEMINI_URL =
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=";

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final HttpClient httpClient = HttpClient.newHttpClient();

    public record QuizRequest(String topic, String difficulty, String apiKey) {}

    @PostMapping(value = "/quiz", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<String> generateQuiz(@RequestBody QuizRequest request) {
        String apiKey = (request.apiKey() != null && !request.apiKey().isBlank())
                ? request.apiKey().trim()
                : System.getenv("GEMINI_API_KEY");
        if (apiKey == null || apiKey.isBlank()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("{\"error\":\"Please paste your free Gemini API key in the setup box (or set GEMINI_API_KEY).\"}");
        }

        String topic = request.topic() == null ? "General Knowledge" : request.topic().trim();
        String difficulty = request.difficulty() == null ? "Medium" : request.difficulty().trim();

        String prompt = String.format(
                "Create a 10-question multiple choice quiz about \"%s\" at \"%s\" difficulty level. " +
                "Each question must have exactly 4 distinct options, a 0-based correctIndex (0-3), " +
                "and a concise 1-2 sentence explanation.",
                topic, difficulty
        );

        Map<String, Object> payload = Map.of(
                "contents", List.of(Map.of("parts", List.of(Map.of("text", prompt)))),
                "generationConfig", Map.of(
                        "responseMimeType", "application/json",
                        "responseSchema", Map.of(
                                "type", "ARRAY",
                                "items", Map.of(
                                        "type", "OBJECT",
                                        "properties", Map.of(
                                                "question", Map.of("type", "STRING"),
                                                "options", Map.of("type", "ARRAY", "items", Map.of("type", "STRING")),
                                                "correctIndex", Map.of("type", "INTEGER"),
                                                "explanation", Map.of("type", "STRING")
                                        ),
                                        "required", List.of("question", "options", "correctIndex", "explanation")
                                )
                        )
                )
        );

        try {
            String requestBody = objectMapper.writeValueAsString(payload);
            HttpRequest httpRequest = HttpRequest.newBuilder()
                    .uri(URI.create(GEMINI_URL + apiKey))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(requestBody))
                    .build();

            HttpResponse<String> response = httpClient.send(httpRequest, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() != 200) {
                return ResponseEntity.status(response.statusCode())
                        .body("{\"error\":\"Gemini API error: " + response.statusCode() + "\"}");
            }

            JsonNode root = objectMapper.readTree(response.body());
            String quizJson = root.path("candidates").path(0)
                    .path("content").path("parts").path(0)
                    .path("text").asText();

            return ResponseEntity.ok(quizJson);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("{\"error\":\"" + e.getMessage().replace("\"", "'") + "\"}");
        }
    }
}