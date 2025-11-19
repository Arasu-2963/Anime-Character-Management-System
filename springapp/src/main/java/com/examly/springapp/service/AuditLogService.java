package com.examly.springapp.service;

import com.examly.springapp.model.AuditLog;
import com.examly.springapp.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class AuditLogService {
    @Autowired
    private AuditLogRepository repository;

    public List<AuditLog> getAll() {
        return repository.findAll();
    }

    public Optional<AuditLog> getById(Long id) {
        return repository.findById(id);
    }

    public AuditLog create(AuditLog entity) {
        return repository.save(entity);
    }

    public AuditLog update(Long id, AuditLog entity) {
        entity.setId(id);
        return repository.save(entity);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
