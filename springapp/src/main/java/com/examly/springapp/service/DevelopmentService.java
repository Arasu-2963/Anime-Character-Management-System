package com.examly.springapp.service;

import com.examly.springapp.model.Development;
import com.examly.springapp.repository.DevelopmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DevelopmentService {
    @Autowired
    private DevelopmentRepository repository;

    public List<Development> getAll() {
        return repository.findAll();
    }

    public Optional<Development> getById(Long id) {
        return repository.findById(id);
    }

    public Development create(Development entity) {
        return repository.save(entity);
    }

    public Development update(Long id, Development entity) {
        entity.setId(id);
        return repository.save(entity);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
