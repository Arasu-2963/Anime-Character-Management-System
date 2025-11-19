package com.examly.springapp.service;

import com.examly.springapp.model.Ability;
import com.examly.springapp.repository.AbilityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class AbilityService {
    @Autowired
    private AbilityRepository repository;

    public List<Ability> getAll() {
        return repository.findAll();
    }

    public Optional<Ability> getById(Long id) {
        return repository.findById(id);
    }

    public Ability create(Ability entity) {
        return repository.save(entity);
    }

    public Ability update(Long id, Ability entity) {
        entity.setId(id);
        return repository.save(entity);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
