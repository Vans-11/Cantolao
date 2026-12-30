package com.cantolao.backend.repository;

import com.cantolao.backend.entity.SolicitudClase;
import com.cantolao.backend.entity.enums.EstadoSolicitud;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SolicitudClaseRepository extends JpaRepository<SolicitudClase, Long> {
    List<SolicitudClase> findAllByOrderByFechaSolicitudDesc();
    List<SolicitudClase> findTop5ByOrderByFechaSolicitudDesc();
    long countByEstado(EstadoSolicitud estado);
    long countByEstadoNot(EstadoSolicitud estado);
}
