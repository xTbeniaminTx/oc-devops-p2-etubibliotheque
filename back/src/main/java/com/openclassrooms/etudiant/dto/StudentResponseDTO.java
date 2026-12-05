package com.openclassrooms.etudiant.dto;

import lombok.Data;

// données renvoyées au front : seulement ce que l'écran affiche
@Data
public class StudentResponseDTO {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
}
