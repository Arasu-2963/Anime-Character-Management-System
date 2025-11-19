package com.examly.springapp.service;

import com.examly.springapp.model.AnimeCharacter;
import com.examly.springapp.repository.AnimeCharacterRepository;
import com.examly.springapp.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AnimeCharacterServiceImpl implements AnimeCharacterService {
    
    @Autowired
    private AnimeCharacterRepository repository;
    
    @Override
    public List<AnimeCharacter> getAllCharacters() {
        return repository.findAll();
    }
    
    @Override
    public AnimeCharacter getCharacterById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Character not found with id: " + id));
    }
    
    @Override
    public AnimeCharacter saveCharacter(AnimeCharacter character) {
        return repository.save(character);
    }
    
    @Override
    public AnimeCharacter updateCharacter(Long id, AnimeCharacter character) {
        AnimeCharacter existing = getCharacterById(id);
        existing.setCharacterName(character.getCharacterName());
        existing.setAnimeSeries(character.getAnimeSeries());
        existing.setRole(character.getRole());
        existing.setAge(character.getAge());
        existing.setPowerLevel(character.getPowerLevel());
        return repository.save(existing);
    }
    
    @Override
    public void deleteCharacter(Long id) {
        getCharacterById(id);
        repository.deleteById(id);
    }
    
    @Override
    public List<AnimeCharacter> getCharactersBySeries(String series) {
        return repository.findByAnimeSeries(series);
    }
    
    @Override
    public Page<AnimeCharacter> getAllCharactersPaged(Pageable pageable) {
        return repository.findAll(pageable);
    }
}
