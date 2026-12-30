package com.cantolao.backend.repository;

import com.cantolao.backend.entity.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
    List<Categoria> findByActivoTrueOrderByEdadMinAsc();
    List<Categoria> findAllByOrderByEdadMinAsc();
    Optional<Categoria> findByNombreIgnoreCase(String nombre);
    long countByActivo(Boolean activo);
}
