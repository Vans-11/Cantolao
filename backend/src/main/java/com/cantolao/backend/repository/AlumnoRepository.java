package com.cantolao.backend.repository;

import com.cantolao.backend.entity.Alumno;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface AlumnoRepository extends JpaRepository<Alumno, Long> {
    Optional<Alumno> findByDocumentoIdentidad(String documentoIdentidad);
    long countByActivo(Boolean activo);
    List<Alumno> findTop5ByOrderByIdDesc();

    @Query("""
        SELECT a FROM Alumno a
        WHERE (:q IS NULL OR :q = ''
               OR LOWER(a.nombres) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(a.apellidos) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(CONCAT(a.nombres, ' ', a.apellidos)) LIKE LOWER(CONCAT('%', :q, '%'))
               OR a.documentoIdentidad LIKE CONCAT('%', :q, '%'))
        ORDER BY a.id DESC
    """)
    List<Alumno> search(@Param("q") String q);
}
