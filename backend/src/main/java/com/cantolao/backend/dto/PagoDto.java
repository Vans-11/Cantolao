package com.cantolao.backend.dto;

import com.cantolao.backend.entity.enums.ConceptoPago;
import com.cantolao.backend.entity.enums.EstadoPago;
import com.cantolao.backend.entity.enums.MetodoPago;
import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class PagoDto {

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Request {
        @NotNull(message = "La inscripción es obligatoria")
        private Long inscripcionId;

        @NotNull(message = "El concepto de pago es obligatorio")
        private ConceptoPago concepto;

        @NotNull(message = "El monto es obligatorio")
        @DecimalMin(value = "0.0", inclusive = false, message = "El monto debe ser mayor a 0")
        private BigDecimal monto;

        @NotNull(message = "El mes es obligatorio")
        @Min(1) @Max(12)
        private Integer mes;

        @NotNull(message = "El año es obligatorio")
        @Min(2020) @Max(2100)
        private Integer anio;

        private LocalDate fechaPago;

        @NotNull(message = "El método de pago es obligatorio")
        private MetodoPago metodoPago;

        private EstadoPago estado;
        private String observacion;
    }

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private Long inscripcionId;
        private Long alumnoId;
        private String alumnoNombreCompleto;
        private String categoriaNombre;
        private ConceptoPago concepto;
        private BigDecimal monto;
        private Integer mes;
        private Integer anio;
        private LocalDate fechaPago;
        private MetodoPago metodoPago;
        private EstadoPago estado;
        private String observacion;
        private LocalDateTime createdAt;
    }
}
