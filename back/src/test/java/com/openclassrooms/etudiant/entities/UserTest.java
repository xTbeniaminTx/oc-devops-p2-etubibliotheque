package com.openclassrooms.etudiant.entities;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

// test unitaire sans Spring ni doublure : User est un simple objet
public class UserTest {

    // BU10 : un agent inscrit a un compte actif, sans rôle particulier
    @Test
    public void test_new_user_account_is_active() {
        // GIVEN
        User user = new User();

        // THEN
        assertThat(user.isAccountNonExpired()).isTrue();
        assertThat(user.isAccountNonLocked()).isTrue();
        assertThat(user.isCredentialsNonExpired()).isTrue();
        assertThat(user.isEnabled()).isTrue();
        assertThat(user.getAuthorities()).isEmpty();
    }
}
