# Student Management System

A full-stack university Student Management System built with Spring Boot, JPA, React, and MySQL.

## Features

- Add a new student
- Update student details
- Delete a student record
- Search students by ID or name
- Display all students
- Validate duplicate email addresses
- Centralized exception handling
- DTO-based API communication

## Tech Stack

- Backend: Java 17, Spring Boot, Spring Web, Spring Data JPA, Bean Validation
- Frontend: React 18, Vite
- Database: MySQL

## Project Structure

```text
backend/
  src/main/java/com/university/studentmanagement/
    config/
    exception/
    student/
      dto/
frontend/
  src/
```

## Database Setup

Create a MySQL database and update credentials in `backend/src/main/resources/application.properties` if needed.

```sql
CREATE DATABASE IF NOT EXISTS student_management;
```

Default backend configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_management?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=password
```

## Run Backend

```bash
cd backend
mvn spring-boot:run
```

The backend runs on `http://localhost:8080`.

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/students` | Add a student |
| `PUT` | `/api/students/{id}` | Update a student |
| `DELETE` | `/api/students/{id}` | Delete a student |
| `GET` | `/api/students/{id}` | Get a student by ID |
| `GET` | `/api/students` | Display all students |
| `GET` | `/api/students/search?query=value` | Search by ID or name |

## Sample Request

```json
{
  "firstName": "Asha",
  "lastName": "Rao",
  "email": "asha.rao@example.com",
  "phone": "+91 9876543210",
  "department": "Computer Science",
  "dateOfBirth": "2002-04-15"
}
```

## Notes

- Email addresses are normalized to lowercase before saving.
- Duplicate email validation happens in the service layer and is also protected by a unique database column.
- Validation and business errors return structured JSON responses.
