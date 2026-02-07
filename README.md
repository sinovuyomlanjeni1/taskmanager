# Student Task Manager

## Project Overview
This is full-stack **Task Management Web Application** built with **Spring Boot and JavaScript**.
It is designed for students to manage tasks, deadlines, and priorities with a clean dashboard.

## Features

* User-friendly task management
* Create, edit, and delete tasks
* Mark tasks as completed using a checkbox
* Task priorities (Low / Medium / High)
* Due dates with automatic status detection:

    * **Overdue Tasks**
    * **Due Soon (next 3 days)**
    * **Completed Tasks**

* Clean dashboard layout
* RESTful backend API
* Server-side business logic (no analytics)

## Tech Stack

* **Backend:** Java 21, Spring Boot, Spring Data JPA (Hibernate), MySQL, REST APIs, JUnit (for service layer testing)
* **Frontend:** HTML, CSS, JavaScript, Fetch API
* **Build Tool:** Maven
* **Tool:** Intellij IDEA, Git/GitHub


## Project Structure

src/main/java/com/student/taskmanager
├── controller
│   └── TaskController.java
├── model
│   ├── Task.java
│   └── User.java
├── repository
│   ├── TaskRepository.java
│   └── UserRepository.java
├── service
│   ├── TaskService.java
│   ├── UserService.java
│   └── EmailService.java

src/main/resources
├── static
│   ├── index.html
│   ├── css
│   │   └── styles.css
│   └── js
│       └── script.js
└── application.properties

## Business Logic

* User-friendly task management
* Overdue: Tasks not completed and due date before today 
* Due Soon: Tasks due within the next 3 days 
* Completed: Tasks marked as completed via checkbox 
* Logic is handled on the server side for data consistency


## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/sinovuyomlanjeni1/crimereportingsystem.git
```

### 2. Configure MySQL Database

```sql
CREATE DATABASE task_manager;

```

### 3. Configure application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/task_manager
spring.datasource.username=root
spring.datasource.password=@Sino2025
spring.jpa.hibernate.ddl-auto=update


### 4. Run the Application

```bash
mvn spring-boot:run
```

Visit in browser: `http://localhost:8080`

## Screenshots

* Adding Task: `screenshots/AddingTask.png`
* Overdue and Due soon Task: `screenshots/OverdueAndDueSoonTasks.png`
* All Tasks: `screenshots/AllTasks.png`
* Completed Tasks : `screenshots/CompletedTasks.png`

## Future Improvements

* User authentication & task ownership 
* Email reminders for due-soon tasks 
* Pagination & sorting 
* Improved UI animations 
* Role-based access (Admin / User)



## Author 

Sinovuyo Mlanjeni :
Aspiring Junior Java Developer

## License

This project is for **educational purposes**.
