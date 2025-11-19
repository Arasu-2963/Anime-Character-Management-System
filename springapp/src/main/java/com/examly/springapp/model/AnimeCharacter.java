package com.examly.springapp.model;

import jakarta.persistence.*;

@Entity
@Table(name = "anime_characters")
public class AnimeCharacter {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String characterName;
    private String animeSeries;
    private String role;
    private Integer age;
    private Integer powerLevel;
    
    public AnimeCharacter() {}
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getCharacterName() { return characterName; }
    public void setCharacterName(String characterName) { this.characterName = characterName; }
    
    public String getAnimeSeries() { return animeSeries; }
    public void setAnimeSeries(String animeSeries) { this.animeSeries = animeSeries; }
    
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    
    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }
    
    public Integer getPowerLevel() { return powerLevel; }
    public void setPowerLevel(Integer powerLevel) { this.powerLevel = powerLevel; }
}