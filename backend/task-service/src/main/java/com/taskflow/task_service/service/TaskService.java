
package com.taskflow.task_service.service;

import com.taskflow.task_service.client.NotificationClient;
import com.taskflow.task_service.model.Task;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;

import java.util.ArrayList;
import java.util.List;

@Service
public class TaskService {

    private final NotificationClient notificationClient;

    public TaskService(NotificationClient notificationClient) {
        this.notificationClient = notificationClient;
    }

    private final List<Task> tasks = new ArrayList<>();

    public List<Task> getAllTasks() {
        return tasks;
    }

    public Task getTaskById(Long id) {
        return tasks.stream()
                .filter(task -> task.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    public Task createTask(Task task) {
        Long id = (long) (tasks.size() + 1);

        task.setId(id);
        tasks.add(task);

        try {
            notificationClient.sendTaskCreatedNotification(task);
        } catch (RestClientException exception) {
            System.err.println(
                    "Failed to send notification: " + exception.getMessage()
            );
        }

        return task;
    }


    public Task updateTask(Long id, Task updatedTask) {

        Task existingTask = getTaskById(id);

        if (existingTask == null) {
            return null;
        }

        existingTask.setTitle(updatedTask.getTitle());
        existingTask.setDescription(updatedTask.getDescription());
        existingTask.setCompleted(updatedTask.isCompleted());

        return existingTask;
    }

    public boolean deleteTask(Long id) {
        return tasks.removeIf(task -> task.getId().equals(id));
    }
}
