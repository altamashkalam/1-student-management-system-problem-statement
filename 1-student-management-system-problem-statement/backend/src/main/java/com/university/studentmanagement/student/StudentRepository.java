package com.university.studentmanagement.student;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface StudentRepository extends JpaRepository<Student, Long> {

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);

    @Query("""
            select s from Student s
            where lower(s.firstName) like lower(concat('%', :query, '%'))
               or lower(s.lastName) like lower(concat('%', :query, '%'))
               or lower(concat(s.firstName, ' ', s.lastName)) like lower(concat('%', :query, '%'))
            """)
    List<Student> searchByName(@Param("query") String query);
}
