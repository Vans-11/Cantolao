package com.cantolao.backend.repository;

import com.cantolao.backend.entity.Horario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface HorarioRepository extends JpaRepository<Horario, Long> {
    List<Horario> findByActivoTrueAndCategoriaActivoTrueOrderByCategoriaEdadMinAscHoraInicioAsc();
    List<Horario> findAllByOrderByCategoriaEdadMinAscHoraInicioAsc();
    List<Horario> findByCategoriaIdAndActivoTrue(Long categoriaId);
}
