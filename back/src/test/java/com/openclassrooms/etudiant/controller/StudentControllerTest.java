package com.openclassrooms.etudiant.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.openclassrooms.etudiant.dto.StudentRequestDTO;
import com.openclassrooms.etudiant.entities.Student;
import com.openclassrooms.etudiant.entities.User;
import com.openclassrooms.etudiant.repository.StudentRepository;
import com.openclassrooms.etudiant.repository.UserRepository;
import com.openclassrooms.etudiant.service.JwtService;
import com.openclassrooms.etudiant.service.UserService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.mysql.MySQLContainer;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;

// routes des étudiants testées avec la vraie base MySQL et un vrai token JWT
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureMockMvc
@Testcontainers
public class StudentControllerTest {

    private static final String URL = "/api/students";
    private static final String FIRST_NAME = "John";
    private static final String LAST_NAME = "Doe";
    private static final String NEW_LAST_NAME = "Smith";
    private static final String EMAIL = "john.doe@test.com";

    @Container
    static MySQLContainer mySQLContainer = new MySQLContainer("mysql:9.7");

    @Autowired
    private UserService userService;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private StudentRepository studentRepository;
    @Autowired
    private JwtService jwtService;
    @Autowired
    private ObjectMapper objectMapper;
    @Autowired
    private MockMvc mockMvc;

    private String bearer;

    @DynamicPropertySource
    static void configureTestProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", () -> mySQLContainer.getJdbcUrl());
        registry.add("spring.datasource.username", () -> mySQLContainer.getUsername());
        registry.add("spring.datasource.password", () -> mySQLContainer.getPassword());
        registry.add("spring.jpa.hibernate.ddl-auto", () -> "create");
    }

    // un agent inscrit et son token, pour passer le filtre JWT
    @BeforeEach
    public void beforeEach() {
        User user = new User();
        user.setFirstName("Agent");
        user.setLastName("Test");
        user.setLogin("agent");
        user.setPassword("password");
        userService.register(user);
        bearer = "Bearer " + jwtService.generateToken(user);
    }

    @AfterEach
    public void afterEach() {
        studentRepository.deleteAll();
        userRepository.deleteAll();
    }

    private Student saveStudent(String email) {
        Student student = new Student();
        student.setFirstName(FIRST_NAME);
        student.setLastName(LAST_NAME);
        student.setEmail(email);
        return studentRepository.save(student);
    }

    private StudentRequestDTO studentRequest(String lastName) {
        StudentRequestDTO studentRequestDTO = new StudentRequestDTO();
        studentRequestDTO.setFirstName(FIRST_NAME);
        studentRequestDTO.setLastName(lastName);
        studentRequestDTO.setEmail(EMAIL);
        return studentRequestDTO;
    }

    // BI2 : la liste renvoie les 2 étudiants de la base
    @Test
    public void findAllStudents() throws Exception {
        // GIVEN
        saveStudent(EMAIL);
        saveStudent("jane.doe@test.com");

        // WHEN
        mockMvc.perform(MockMvcRequestBuilders.get(URL)
                .header(HttpHeaders.AUTHORIZATION, bearer))
                .andDo(print())
                // THEN
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$", hasSize(2)));
    }

    // BI3 : un étudiant valide est créé avec son id
    @Test
    public void createStudent() throws Exception {
        // WHEN
        mockMvc.perform(MockMvcRequestBuilders.post(URL)
                .header(HttpHeaders.AUTHORIZATION, bearer)
                .content(objectMapper.writeValueAsString(studentRequest(LAST_NAME)))
                .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                // THEN
                .andExpect(MockMvcResultMatchers.status().isCreated())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id", notNullValue()))
                .andExpect(MockMvcResultMatchers.jsonPath("$.email").value(EMAIL));
    }

    // BI4 : un étudiant existant est renvoyé
    @Test
    public void findStudentById() throws Exception {
        // GIVEN
        Student student = saveStudent(EMAIL);

        // WHEN
        mockMvc.perform(MockMvcRequestBuilders.get(URL + "/" + student.getId())
                .header(HttpHeaders.AUTHORIZATION, bearer))
                .andDo(print())
                // THEN
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.email").value(EMAIL));
    }

    // BI5 : le nouveau nom est enregistré
    @Test
    public void updateStudent() throws Exception {
        // GIVEN
        Student student = saveStudent(EMAIL);

        // WHEN
        mockMvc.perform(MockMvcRequestBuilders.put(URL + "/" + student.getId())
                .header(HttpHeaders.AUTHORIZATION, bearer)
                .content(objectMapper.writeValueAsString(studentRequest(NEW_LAST_NAME)))
                .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                // THEN
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.lastName").value(NEW_LAST_NAME));
    }

    // BI6 : l'étudiant supprimé n'est plus en base
    @Test
    public void deleteStudent() throws Exception {
        // GIVEN
        Student student = saveStudent(EMAIL);

        // WHEN
        mockMvc.perform(MockMvcRequestBuilders.delete(URL + "/" + student.getId())
                .header(HttpHeaders.AUTHORIZATION, bearer))
                .andDo(print())
                // THEN
                .andExpect(MockMvcResultMatchers.status().isNoContent());
        assertThat(studentRepository.existsById(student.getId())).isFalse();
    }

    // BI7 : un étudiant inexistant renvoie 404
    @Test
    public void findUnknownStudentReturnsNotFound() throws Exception {
        // WHEN
        mockMvc.perform(MockMvcRequestBuilders.get(URL + "/999")
                .header(HttpHeaders.AUTHORIZATION, bearer))
                .andDo(print())
                // THEN
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }
}
