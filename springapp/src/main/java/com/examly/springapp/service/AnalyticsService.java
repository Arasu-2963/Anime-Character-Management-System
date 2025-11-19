package com.examly.springapp.service;

import com.examly.springapp.model.Analytics;
import com.examly.springapp.repository.AnalyticsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class AnalyticsService {
    @Autowired
    private AnalyticsRepository repository;

    public List<Analytics> getAll() {
        return repository.findAll();
    }

    public Optional<Analytics> getById(Long id) {
        return repository.findById(id);
    }

    public Analytics create(Analytics entity) {
        return repository.save(entity);
    }

    public Analytics update(Long id, Analytics entity) {
        entity.setId(id);
        return repository.save(entity);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
