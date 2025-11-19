package com.examly.springapp.model;

import jakarta.persistence.*;

@Entity
@Table(name = "character_relationships")
public class CharacterRelationship {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "character1_id")
    private AnimeCharacter character1;
    
    @ManyToOne
    @JoinColumn(name = "character2_id")
    private AnimeCharacter character2;
    
    private String relationshipType;
    
    @Column(length = 1000)
    private String description;

    public CharacterRelationship() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public AnimeCharacter getCharacter1() { return character1; }
    public void setCharacter1(AnimeCharacter character1) { this.character1 = character1; }
    
    public AnimeCharacter getCharacter2() { return character2; }
    public void setCharacter2(AnimeCharacter character2) { this.character2 = character2; }
    
    public String getRelationshipType() { return relationshipType; }
    public void setRelationshipType(String relationshipType) { this.relationshipType = relationshipType; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
