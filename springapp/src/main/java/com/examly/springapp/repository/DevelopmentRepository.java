package com.examly.springapp.repository;

import com.examly.springapp.model.Development;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DevelopmentRepository extends JpaRepository<Development, Long> {
}
