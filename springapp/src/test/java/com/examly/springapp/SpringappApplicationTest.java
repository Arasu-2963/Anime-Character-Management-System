package com.examly.springapp;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import java.io.File;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.fail;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import org.springframework.test.context.ActiveProfiles;

@ActiveProfiles("test")
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@SpringBootTest(classes = SpringappApplication.class)
@AutoConfigureMockMvc
class SpringappAnimeCharacterTests {

    @Autowired
    private MockMvc mockMvc;

    // ---------- Core API Tests ----------
    @Order(1)
    @Test
    void AddCharacterReturns200() throws Exception {
        String characterData = """
                {
                    "characterName": "Naruto Uzumaki",
                    "animeSeries": "Naruto",
                    "role": "Protagonist",
                    "age": 17,
                    "powerLevel": 9000
                }
                """;

        mockMvc.perform(post("/api/characters")
                        .with(jwt())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(characterData)
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andReturn();
    }

    @Order(2)
    @Test
    void GetAllCharactersReturnsArray() throws Exception {
        mockMvc.perform(get("/api/characters")
                        .with(jwt())
                        .accept(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andReturn();
    }

    @Order(3)
    @Test
    void GetCharacterByIdReturns200() throws Exception {
        mockMvc.perform(get("/api/characters/1")
                        .with(jwt())
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.characterName").exists())
                .andReturn();
    }

    @Order(4)
    @Test
    void UpdateCharacterReturns200() throws Exception {
        String updatedData = """
                {
                    "characterName": "Naruto Uzumaki",
                    "animeSeries": "Naruto Shippuden",
                    "role": "Protagonist",
                    "age": 19,
                    "powerLevel": 9500
                }
                """;

        mockMvc.perform(put("/api/characters/1")
                        .with(jwt())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updatedData)
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.animeSeries").value("Naruto Shippuden"))
                .andReturn();
    }

    @Order(5)
    @Test
    void DeleteCharacterReturns200() throws Exception {
        mockMvc.perform(delete("/api/characters/1")
                        .with(jwt())
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().string("Character with ID 1 deleted successfully!"))
                .andReturn();
    }

    // ---------- Project Structure Tests ----------
    @Test
    void ControllerDirectoryExists() {
        String directoryPath = "src/main/java/com/examly/springapp/controller";
        File directory = new File(directoryPath);
        assertTrue(directory.exists() && directory.isDirectory());
    }

    @Test
    void AnimeCharacterControllerFileExists() {
        String filePath = "src/main/java/com/examly/springapp/controller/AnimeCharacterController.java";
        File file = new File(filePath);
        assertTrue(file.exists() && file.isFile());
    }

    @Test
    void ModelDirectoryExists() {
        String directoryPath = "src/main/java/com/examly/springapp/model";
        File directory = new File(directoryPath);
        assertTrue(directory.exists() && directory.isDirectory());
    }

    @Test
    void AnimeCharacterModelFileExists() {
        String filePath = "src/main/java/com/examly/springapp/model/AnimeCharacter.java";
        File file = new File(filePath);
        assertTrue(file.exists() && file.isFile());
    }

    @Test
    void RepositoryDirectoryExists() {
        String directoryPath = "src/main/java/com/examly/springapp/repository";
        File directory = new File(directoryPath);
        assertTrue(directory.exists() && directory.isDirectory());
    }

    @Test
    void ServiceDirectoryExists() {
        String directoryPath = "src/main/java/com/examly/springapp/service";
        File directory = new File(directoryPath);
        assertTrue(directory.exists() && directory.isDirectory());
    }

    @Test
    void AnimeCharacterServiceClassExists() {
        checkClassExists("com.examly.springapp.service.AnimeCharacterService");
    }

    @Test
    void AnimeCharacterModelClassExists() {
        checkClassExists("com.examly.springapp.model.AnimeCharacter");
    }

    @Test
    void AnimeCharacterModelHasCharacterNameField() {
        checkFieldExists("com.examly.springapp.model.AnimeCharacter", "characterName");
    }

    @Test
    void AnimeCharacterModelHasAnimeSeriesField() {
        checkFieldExists("com.examly.springapp.model.AnimeCharacter", "animeSeries");
    }

    @Test
    void AnimeCharacterModelHasRoleField() {
        checkFieldExists("com.examly.springapp.model.AnimeCharacter", "role");
    }

    @Test
    void AnimeCharacterModelHasAgeField() {
        checkFieldExists("com.examly.springapp.model.AnimeCharacter", "age");
    }

    @Test
    void AnimeCharacterModelHasPowerLevelField() {
        checkFieldExists("com.examly.springapp.model.AnimeCharacter", "powerLevel");
    }

    @Test
    void AnimeCharacterRepoExtendsJpaRepository() {
        checkClassImplementsInterface("com.examly.springapp.repository.AnimeCharacterRepository",
                "org.springframework.data.jpa.repository.JpaRepository");
    }

    @Test
    void ResourceNotFoundExceptionClassExists() {
        checkClassExists("com.examly.springapp.exception.ResourceNotFoundException");
    }

    @Test
    void ResourceNotFoundExceptionExtendsRuntimeException() {
        try {
            Class<?> clazz = Class.forName("com.examly.springapp.exception.ResourceNotFoundException");
            assertTrue(RuntimeException.class.isAssignableFrom(clazz),
                    "ResourceNotFoundException should extend RuntimeException");
        } catch (ClassNotFoundException e) {
            fail("ResourceNotFoundException class does not exist.");
        }
    }

    // ---------- Helpers ----------
    private void checkClassExists(String className) {
        try {
            Class.forName(className);
        } catch (ClassNotFoundException e) {
            fail("Class " + className + " does not exist.");
        }
    }

    private void checkFieldExists(String className, String fieldName) {
        try {
            Class<?> clazz = Class.forName(className);
            clazz.getDeclaredField(fieldName);
        } catch (ClassNotFoundException | NoSuchFieldException e) {
            fail("Field " + fieldName + " in class " + className + " does not exist.");
        }
    }

    private void checkClassImplementsInterface(String className, String interfaceName) {
        try {
            Class<?> clazz = Class.forName(className);
            Class<?> interfaceClazz = Class.forName(interfaceName);
            assertTrue(interfaceClazz.isAssignableFrom(clazz));
        } catch (ClassNotFoundException e) {
            fail("Class " + className + " or interface " + interfaceName + " does not exist.");
        }
    }
}
