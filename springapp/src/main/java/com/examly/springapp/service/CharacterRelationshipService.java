package com.examly.springapp.service;

import com.examly.springapp.model.CharacterRelationship;
import com.examly.springapp.repository.CharacterRelationshipRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CharacterRelationshipService {
    @Autowired
    private CharacterRelationshipRepository repository;

    public List<CharacterRelationship> getAll() {
        return repository.findAll();
    }

    public Optional<CharacterRelationship> getById(Long id) {
        return repository.findById(id);
    }

    public CharacterRelationship create(CharacterRelationship entity) {
        return repository.save(entity);
    }

    public CharacterRelationship update(Long id, CharacterRelationship entity) {
        entity.setId(id);
        return repository.save(entity);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
