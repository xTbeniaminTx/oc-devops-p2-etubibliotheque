package com.openclassrooms.etudiant.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;

import static org.assertj.core.api.Assertions.assertThat;

// test unitaire sans Spring ni doublure : JwtService ne dépend que de sa clé et de sa durée
public class JwtServiceTest {

    // clé fictive en Base64, réservée aux tests (la vraie clé reste dans le .env)
    private static final String SECRET = "Y2xlLWRlLXRlc3QtdW5pcXVlbWVudC1wb3VyLWxlcy10ZXN0cy11bml0YWlyZXM=";
    private static final long EXPIRATION = 3600000;
    private static final String LOGIN = "login";

    private JwtService jwtService;
    private UserDetails userDetails;

    @BeforeEach
    public void setUp() {
        jwtService = new JwtService(SECRET, EXPIRATION);
        userDetails = User.withUsername(LOGIN).password("password").build();
    }

    // BU1 : un agent connu reçoit un token
    @Test
    public void test_generate_token_returns_token() {
        // WHEN
        String token = jwtService.generateToken(userDetails);
        // THEN
        assertThat(token).isNotBlank();
    }

    // BU2 : le token généré contient le login de l'agent
    @Test
    public void test_extract_username_returns_login() {
        // GIVEN
        String token = jwtService.generateToken(userDetails);

        // WHEN
        String username = jwtService.extractUsername(token);

        // THEN
        assertThat(username).isEqualTo(LOGIN);
    }
}
