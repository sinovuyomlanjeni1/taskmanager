package com.student.taskmanager.controller;

import com.student.taskmanager.model.Task;
import com.student.taskmanager.service.TaskService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tasks")
@CrossOrigin
public class TaskController {
    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @GetMapping
    public List<Task> getAllTasks() {
        return taskService.getAllTasks();
    }

    @PostMapping
    public Task createTask(@RequestBody Task task) {
        return taskService.createTask(task);
    }

    @PutMapping("/{id}")
    public Task updateTask(@PathVariable Long id, @RequestBody Task task) {
        return taskService.updateTask(id, task);
    }

    @PatchMapping("/{id}/completed")
    public void toggleCompleted(@PathVariable Long id, @RequestParam boolean completed) {
        taskService.toggleCompleted(id, completed);
    }

    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
    }

    // DASHBOARD ENDPOINTS
    @GetMapping("/completed")
    public List<Task> completed() {
        return taskService.getCompletedTasks();
    }

    @GetMapping("/overdue")
    public List<Task> overdue() {
        return taskService.getOverdueTasks();
    }

    @GetMapping("/due-soon")
    public List<Task> dueSoon() {
        return taskService.getDueSoonTasks();
    }
}
