package com.cantolao.backend.repository;

import com.cantolao.backend.entity.Inscripcion;
import com.cantolao.backend.entity.enums.EstadoInscripcion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InscripcionRepository extends JpaRepository<Inscripcion, Long> {
    boolean existsByAlumnoIdAndEstado(Long alumnoId, EstadoInscripcion estado);
    boolean existsByAlumnoIdAndEstadoAndIdNot(Long alumnoId, EstadoInscripcion estado, Long id);
    List<Inscripcion> findAllByOrderByIdDesc();
    List<Inscripcion> findByAlumnoIdOrderByIdDesc(Long alumnoId);
    long countByEstado(EstadoInscripcion estado);
}
