package com.openclassrooms.etudiant.service;

import com.openclassrooms.etudiant.dto.StudentRequestDTO;
import com.openclassrooms.etudiant.dto.StudentResponseDTO;
import com.openclassrooms.etudiant.entities.Student;
import com.openclassrooms.etudiant.mapper.StudentDtoMapper;
import com.openclassrooms.etudiant.repository.StudentRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

// règles métier des étudiants : le controller reçoit la demande, le service décide
@Service
@Transactional
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository studentRepository;
    private final StudentDtoMapper studentDtoMapper;

    public List<StudentResponseDTO> findAll() {
        return studentRepository.findAll().stream()
                .map(studentDtoMapper::toDto)
                .toList();
    }

    public StudentResponseDTO findById(Long id) {
        return studentDtoMapper.toDto(getStudent(id));
    }

    // email vérifié avant l'enregistrement : sinon la contrainte unique de la base
    // donnerait une erreur 500
    public StudentResponseDTO create(StudentRequestDTO studentRequestDTO) {
        if (studentRepository.existsByEmail(studentRequestDTO.getEmail())) {
            throw new IllegalArgumentException("Student email already exists");
        }
        Student student = studentRepository.save(studentDtoMapper.toEntity(studentRequestDTO));
        return studentDtoMapper.toDto(student);
    }

    // l'étudiant peut garder son propre email : on cherche seulement chez les
    // autres
    public StudentResponseDTO update(Long id, StudentRequestDTO studentRequestDTO) {
        Student student = getStudent(id);
        if (studentRepository.existsByEmailAndIdNot(studentRequestDTO.getEmail(), id)) {
            throw new IllegalArgumentException("Student email already exists");
        }
        studentDtoMapper.updateEntity(studentRequestDTO, student);
        return studentDtoMapper.toDto(studentRepository.save(student));
    }

    public void delete(Long id) {
        studentRepository.delete(getStudent(id));
    }

    // étudiant introuvable : EntityNotFoundException, traduite en 404 par le
    // RestExceptionHandler
    private Student getStudent(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Student " + id + " not found"));
    }
}
