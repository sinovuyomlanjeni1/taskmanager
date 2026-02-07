package com.student.taskmanager.repository;

import com.student.taskmanager.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByCompletedTrue();

    List<Task> findByCompletedFalseAndDueDateBefore(LocalDate date);

    List<Task> findByCompletedFalseAndDueDateBetween(LocalDate start, LocalDate end);
}
