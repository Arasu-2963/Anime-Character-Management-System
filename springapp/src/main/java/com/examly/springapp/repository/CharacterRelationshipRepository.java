package com.examly.springapp.repository;

import com.examly.springapp.model.CharacterRelationship;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CharacterRelationshipRepository extends JpaRepository<CharacterRelationship, Long> {
}
