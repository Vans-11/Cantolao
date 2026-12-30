package com.cantolao.backend.repository;

import com.cantolao.backend.entity.Pago;
import com.cantolao.backend.entity.enums.EstadoPago;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.math.BigDecimal;
import java.util.List;

public interface PagoRepository extends JpaRepository<Pago, Long> {
    List<Pago> findAllByOrderByIdDesc();
    List<Pago> findByInscripcionIdOrderByIdDesc(Long inscripcionId);
    List<Pago> findByInscripcionAlumnoIdOrderByIdDesc(Long alumnoId);
    List<Pago> findTop5ByOrderByIdDesc();
    long countByEstado(EstadoPago estado);

    @Query("SELECT COALESCE(SUM(p.monto), 0) FROM Pago p WHERE p.estado = com.cantolao.backend.entity.enums.EstadoPago.PAGADO")
    BigDecimal sumTotalIngresosPagados();
}
