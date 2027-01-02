package com.taskflow.task_service.client;

import com.taskflow.task_service.model.Task;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class NotificationClient {

    private final RestClient restClient;

    public NotificationClient(RestClient.Builder restClientBuilder) {
        this.restClient = restClientBuilder
                .baseUrl("http://notification-service")
                .build();
    }

    public void sendTaskCreatedNotification(Task task) {

        String message = "Your task has been created: " + task.getTitle();

        NotificationRequest request = new NotificationRequest(message, false);

        restClient.post()
                .uri("/api/notifications")
                .body(request)
                .retrieve()
                .toBodilessEntity();
    }

    private record NotificationRequest(String message, boolean read) {
    }
}