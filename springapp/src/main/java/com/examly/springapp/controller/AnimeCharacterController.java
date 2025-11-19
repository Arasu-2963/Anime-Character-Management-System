package com.examly.springapp.controller;

import com.examly.springapp.model.AnimeCharacter;
import com.examly.springapp.service.AnimeCharacterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/characters")
@CrossOrigin(origins = {"http://localhost:8081", "http://localhost:3000", "http://localhost:3001"})
public class AnimeCharacterController {
    
    @Autowired
    private AnimeCharacterService service;
    
    @GetMapping
    public List<AnimeCharacter> getAllCharacters() {
        return service.getAllCharacters();
    }
    
    @GetMapping("/paged")
    public Page<AnimeCharacter> getCharactersPaged(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {
        Sort.Direction sortDirection = direction.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
        Sort sort = Sort.by(sortDirection, sortBy);
        return service.getAllCharactersPaged(PageRequest.of(page, size, sort));
    }
    
    @GetMapping("/{id}")
    public AnimeCharacter getCharacterById(@PathVariable Long id) {
        return service.getCharacterById(id);
    }
    
    @PostMapping
    public AnimeCharacter createCharacter(@RequestBody AnimeCharacter character) {
        return service.saveCharacter(character);
    }
    
    @PutMapping("/{id}")
    public AnimeCharacter updateCharacter(@PathVariable Long id, @RequestBody AnimeCharacter character) {
        return service.updateCharacter(id, character);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCharacter(@PathVariable Long id) {
        service.deleteCharacter(id);
        return ResponseEntity.ok("Character with ID " + id + " deleted successfully!");
    }
    
    @GetMapping("/series/{series}")
    public List<AnimeCharacter> getCharactersBySeries(@PathVariable String series) {
        return service.getCharactersBySeries(series);
    }
}
