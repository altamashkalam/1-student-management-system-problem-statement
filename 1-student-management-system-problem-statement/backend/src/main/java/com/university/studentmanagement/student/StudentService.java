package com.university.studentmanagement.student;

import com.university.studentmanagement.exception.DuplicateEmailException;
import com.university.studentmanagement.exception.StudentNotFoundException;
import com.university.studentmanagement.student.dto.StudentRequest;
import com.university.studentmanagement.student.dto.StudentResponse;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final StudentMapper studentMapper;

    public StudentService(StudentRepository studentRepository, StudentMapper studentMapper) {
        this.studentRepository = studentRepository;
        this.studentMapper = studentMapper;
    }

    @Transactional
    public StudentResponse create(StudentRequest request) {
        if (studentRepository.existsByEmailIgnoreCase(request.getEmail().trim())) {
            throw new DuplicateEmailException("Email address already exists");
        }

        Student student = studentMapper.toEntity(request);
        return studentMapper.toResponse(studentRepository.save(student));
    }

    @Transactional
    public StudentResponse update(Long id, StudentRequest request) {
        Student student = getEntityById(id);
        if (studentRepository.existsByEmailIgnoreCaseAndIdNot(request.getEmail().trim(), id)) {
            throw new DuplicateEmailException("Email address already exists");
        }

        studentMapper.updateEntity(student, request);
        return studentMapper.toResponse(studentRepository.save(student));
    }

    @Transactional(readOnly = true)
    public StudentResponse getById(Long id) {
        return studentMapper.toResponse(getEntityById(id));
    }

    @Transactional(readOnly = true)
    public List<StudentResponse> getAll() {
        return studentRepository.findAll()
                .stream()
                .map(studentMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<StudentResponse> search(String query) {
        if (query == null || query.isBlank()) {
            return getAll();
        }

        String trimmedQuery = query.trim();
        try {
            Long id = Long.valueOf(trimmedQuery);
            return List.of(getById(id));
        } catch (NumberFormatException ignored) {
            return studentRepository.searchByName(trimmedQuery)
                    .stream()
                    .map(studentMapper::toResponse)
                    .toList();
        } catch (StudentNotFoundException ignored) {
            return List.of();
        }
    }

    @Transactional
    public void delete(Long id) {
        Student student = getEntityById(id);
        studentRepository.delete(student);
    }

    private Student getEntityById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student not found with id " + id));
    }
}
