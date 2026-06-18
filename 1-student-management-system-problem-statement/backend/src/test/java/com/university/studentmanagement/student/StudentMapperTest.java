package com.university.studentmanagement.student;

import static org.assertj.core.api.Assertions.assertThat;

import com.university.studentmanagement.student.dto.StudentRequest;
import java.time.LocalDate;
import org.junit.jupiter.api.Test;

class StudentMapperTest {

    private final StudentMapper studentMapper = new StudentMapper();

    @Test
    void toEntityNormalizesEmailAndTrimsFields() {
        StudentRequest request = new StudentRequest();
        request.setFirstName(" Asha ");
        request.setLastName(" Rao ");
        request.setEmail(" ASHA.RAO@EXAMPLE.COM ");
        request.setPhone(" +91 9876543210 ");
        request.setDepartment(" Computer Science ");
        request.setDateOfBirth(LocalDate.of(2002, 4, 15));

        Student student = studentMapper.toEntity(request);

        assertThat(student.getFirstName()).isEqualTo("Asha");
        assertThat(student.getLastName()).isEqualTo("Rao");
        assertThat(student.getEmail()).isEqualTo("asha.rao@example.com");
        assertThat(student.getDepartment()).isEqualTo("Computer Science");
        assertThat(student.getCreatedAt()).isNotNull();
        assertThat(student.getUpdatedAt()).isNotNull();
    }
}
