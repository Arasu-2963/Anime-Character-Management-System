package com.examly.springapp.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "analytics")
public class Analytics {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String metricType;
    private Double value;
    
    @Column(nullable = false)
    private LocalDate date = LocalDate.now();
    
    @ManyToOne
    @JoinColumn(name = "character_id")
    private AnimeCharacter character;
    
    private String category;

    public Analytics() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getMetricType() { return metricType; }
    public void setMetricType(String metricType) { this.metricType = metricType; }
    
    public Double getValue() { return value; }
    public void setValue(Double value) { this.value = value; }
    
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    
    public AnimeCharacter getCharacter() { return character; }
    public void setCharacter(AnimeCharacter character) { this.character = character; }
    
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
}
