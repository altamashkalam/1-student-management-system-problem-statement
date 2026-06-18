package com.university.studentmanagement.student;

import com.university.studentmanagement.student.dto.StudentRequest;
import com.university.studentmanagement.student.dto.StudentResponse;
import java.time.LocalDateTime;
import org.springframework.stereotype.Component;

@Component
public class StudentMapper {

    public Student toEntity(StudentRequest request) {
        Student student = new Student();
        updateEntity(student, request);
        LocalDateTime now = LocalDateTime.now();
        student.setCreatedAt(now);
        student.setUpdatedAt(now);
        return student;
    }

    public void updateEntity(Student student, StudentRequest request) {
        student.setFirstName(request.getFirstName().trim());
        student.setLastName(request.getLastName().trim());
        student.setEmail(request.getEmail().trim().toLowerCase());
        student.setPhone(request.getPhone() == null ? "" : request.getPhone().trim());
        student.setDepartment(request.getDepartment().trim());
        student.setDateOfBirth(request.getDateOfBirth());
        student.setUpdatedAt(LocalDateTime.now());
    }

    public StudentResponse toResponse(Student student) {
        StudentResponse response = new StudentResponse();
        response.setId(student.getId());
        response.setFirstName(student.getFirstName());
        response.setLastName(student.getLastName());
        response.setEmail(student.getEmail());
        response.setPhone(student.getPhone());
        response.setDepartment(student.getDepartment());
        response.setDateOfBirth(student.getDateOfBirth());
        response.setCreatedAt(student.getCreatedAt());
        response.setUpdatedAt(student.getUpdatedAt());
        return response;
    }
}
