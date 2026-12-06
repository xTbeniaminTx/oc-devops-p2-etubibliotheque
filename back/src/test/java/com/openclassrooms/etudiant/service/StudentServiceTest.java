package com.openclassrooms.etudiant.service;

import com.openclassrooms.etudiant.dto.StudentRequestDTO;
import com.openclassrooms.etudiant.dto.StudentResponseDTO;
import com.openclassrooms.etudiant.entities.Student;
import com.openclassrooms.etudiant.mapper.StudentDtoMapper;
import com.openclassrooms.etudiant.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

// repository et mapper sont des doublures : on teste seulement la logique du service
@ExtendWith(MockitoExtension.class)
public class StudentServiceTest {

    private static final Long ID = 1L;
    private static final String FIRST_NAME = "John";
    private static final String LAST_NAME = "Doe";
    private static final String NEW_LAST_NAME = "Smith";
    private static final String EMAIL = "john.doe@test.com";

    @Mock
    private StudentRepository studentRepository;
    @Mock
    private StudentDtoMapper studentDtoMapper;
    @InjectMocks
    private StudentService studentService;

    private Student student;
    private StudentRequestDTO request;
    private StudentResponseDTO response;

    @BeforeEach
    public void setUp() {
        student = new Student();
        student.setId(ID);
        student.setFirstName(FIRST_NAME);
        student.setLastName(LAST_NAME);
        student.setEmail(EMAIL);

        request = new StudentRequestDTO();
        request.setFirstName(FIRST_NAME);
        request.setLastName(LAST_NAME);
        request.setEmail(EMAIL);

        response = new StudentResponseDTO();
        response.setId(ID);
        response.setFirstName(FIRST_NAME);
        response.setLastName(LAST_NAME);
        response.setEmail(EMAIL);
    }

    // BU4 : la liste contient tous les étudiants
    @Test
    public void test_find_all_returns_students() {
        // GIVEN
        Student other = new Student();
        when(studentRepository.findAll()).thenReturn(List.of(student, other));
        when(studentDtoMapper.toDto(student)).thenReturn(response);
        when(studentDtoMapper.toDto(other)).thenReturn(new StudentResponseDTO());

        // WHEN
        List<StudentResponseDTO> result = studentService.findAll();

        // THEN
        assertThat(result).hasSize(2);
    }

    // BU5 : un étudiant existant est renvoyé
    @Test
    public void test_find_by_id_returns_student() {
        // GIVEN
        when(studentRepository.findById(ID)).thenReturn(Optional.of(student));
        when(studentDtoMapper.toDto(student)).thenReturn(response);

        // WHEN
        StudentResponseDTO result = studentService.findById(ID);

        // THEN
        assertThat(result.getId()).isEqualTo(ID);
        assertThat(result.getEmail()).isEqualTo(EMAIL);
    }

    // BU6 : un étudiant avec un email libre est enregistré
    @Test
    public void test_create_returns_saved_student() {
        // GIVEN
        Student newStudent = new Student();
        when(studentRepository.existsByEmail(EMAIL)).thenReturn(false);
        when(studentDtoMapper.toEntity(request)).thenReturn(newStudent);
        when(studentRepository.save(newStudent)).thenReturn(student);
        when(studentDtoMapper.toDto(student)).thenReturn(response);

        // WHEN
        StudentResponseDTO result = studentService.create(request);

        // THEN
        verify(studentRepository).save(newStudent);
        assertThat(result.getId()).isEqualTo(ID);
    }

    // BU7 : le nouveau nom est enregistré
    @Test
    public void test_update_returns_updated_student() {
        // GIVEN
        request.setLastName(NEW_LAST_NAME);
        response.setLastName(NEW_LAST_NAME);
        when(studentRepository.findById(ID)).thenReturn(Optional.of(student));
        when(studentRepository.existsByEmailAndIdNot(EMAIL, ID)).thenReturn(false);
        when(studentRepository.save(student)).thenReturn(student);
        when(studentDtoMapper.toDto(student)).thenReturn(response);

        // WHEN
        StudentResponseDTO result = studentService.update(ID, request);

        // THEN
        verify(studentDtoMapper).updateEntity(request, student);
        assertThat(result.getLastName()).isEqualTo(NEW_LAST_NAME);
    }

    // BU8 : la suppression est demandée au repository
    @Test
    public void test_delete_removes_student() {
        // GIVEN
        when(studentRepository.findById(ID)).thenReturn(Optional.of(student));

        // WHEN
        studentService.delete(ID);

        // THEN
        verify(studentRepository).delete(student);
    }

    // BU11 : un email déjà pris est refusé
    @Test
    public void test_create_with_existing_email_throws_IllegalArgumentException() {
        // GIVEN
        when(studentRepository.existsByEmail(EMAIL)).thenReturn(true);

        // THEN
        assertThrows(IllegalArgumentException.class, () -> studentService.create(request));
    }
}
