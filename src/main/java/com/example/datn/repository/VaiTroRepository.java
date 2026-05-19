package com.example.datn.repository;

import com.example.datn.entity.VaiTro;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import java.util.Optional;

public interface VaiTroRepository extends JpaRepository<VaiTro, Integer>, JpaSpecificationExecutor<VaiTro> {
    Optional<VaiTro> findByTen(String ten);
}