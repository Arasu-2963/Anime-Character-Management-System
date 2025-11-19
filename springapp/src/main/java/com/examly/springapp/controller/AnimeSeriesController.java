package com.examly.springapp.controller;

import com.examly.springapp.model.AnimeSeries;
import com.examly.springapp.service.AnimeSeriesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/anime-series")
@CrossOrigin(origins = "http://localhost:8081")
public class AnimeSeriesController {
    @Autowired
    private AnimeSeriesService service;

    @GetMapping
    public ResponseEntity<List<AnimeSeries>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<AnimeSeries> getById(@PathVariable Long id) {
        return service.getById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public AnimeSeries create(@RequestBody AnimeSeries entity) {
        return service.create(entity);
    }

    @PutMapping("/{id}")
    public ResponseEntity<AnimeSeries> update(@PathVariable Long id, @RequestBody AnimeSeries entity) {
        return ResponseEntity.ok(service.update(id, entity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
