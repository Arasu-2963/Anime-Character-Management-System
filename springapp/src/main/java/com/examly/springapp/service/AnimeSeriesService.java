package com.examly.springapp.service;

import com.examly.springapp.model.AnimeSeries;
import com.examly.springapp.repository.AnimeSeriesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class AnimeSeriesService {
    @Autowired
    private AnimeSeriesRepository repository;

    public List<AnimeSeries> getAll() {
        return repository.findAll();
    }

    public Optional<AnimeSeries> getById(Long id) {
        return repository.findById(id);
    }

    public AnimeSeries create(AnimeSeries entity) {
        // Ensure the DB 'name' column is populated (table has both 'name' and 'title' columns)
        if (entity.getName() == null && entity.getTitle() != null) {
            entity.setName(entity.getTitle());
        }
        return repository.save(entity);
    }

    public AnimeSeries update(Long id, AnimeSeries entity) {
        entity.setId(id);
        return repository.save(entity);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
