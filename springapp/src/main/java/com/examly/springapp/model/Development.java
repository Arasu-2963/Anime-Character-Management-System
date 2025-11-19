package com.examly.springapp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "developments")
public class Development {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "character_id")
    private AnimeCharacter character;
    
    @ManyToOne
    @JoinColumn(name = "developer_id")
    private User developer;
    
    private String phase;
    
    @Column(length = 2000)
    private String notes;
    
    @Column(nullable = false)
    private LocalDateTime developmentDate = LocalDateTime.now();
    
    private String status;

    public Development() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public AnimeCharacter getCharacter() { return character; }
    public void setCharacter(AnimeCharacter character) { this.character = character; }
    
    public User getDeveloper() { return developer; }
    public void setDeveloper(User developer) { this.developer = developer; }
    
    public String getPhase() { return phase; }
    public void setPhase(String phase) { this.phase = phase; }
    
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    
    public LocalDateTime getDevelopmentDate() { return developmentDate; }
    public void setDevelopmentDate(LocalDateTime developmentDate) { this.developmentDate = developmentDate; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
