package com.examly.springapp.repository;

import com.examly.springapp.model.AnimeSeries;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AnimeSeriesRepository extends JpaRepository<AnimeSeries, Long> {
}
