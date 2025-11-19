package com.examly.springapp.service;

import com.examly.springapp.model.AnimeCharacter;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;

public interface AnimeCharacterService {
    List<AnimeCharacter> getAllCharacters();
    AnimeCharacter getCharacterById(Long id);
    AnimeCharacter saveCharacter(AnimeCharacter character);
    AnimeCharacter updateCharacter(Long id, AnimeCharacter character);
    void deleteCharacter(Long id);
    List<AnimeCharacter> getCharactersBySeries(String series);
    Page<AnimeCharacter> getAllCharactersPaged(Pageable pageable);
}
