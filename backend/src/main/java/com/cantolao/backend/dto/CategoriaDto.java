package com.cantolao.backend.dto;

import com.cantolao.backend.entity.enums.Bloque;
import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;

public class CategoriaDto {

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Request {
        @NotBlank(message = "El nombre de la categoría es obligatorio")
        private String nombre;

        @NotNull(message = "La edad mínima es obligatoria")
        @Min(value = 3, message = "La edad mínima debe ser mayor o igual a 3")
        private Integer edadMin;

        @NotNull(message = "La edad máxima es obligatoria")
        @Max(value = 25, message = "La edad máxima no debe superar 25")
        private Integer edadMax;

        @NotBlank(message = "El rango de edad es obligatorio")
        private String rangoEdad;

        @NotNull(message = "La mensualidad es obligatoria")
        @DecimalMin(value = "0.0", inclusive = false, message = "La mensualidad debe ser mayor a 0")
        private BigDecimal mensualidad;

        @NotNull(message = "El costo de inscripción es obligatorio")
        @DecimalMin(value = "0.0", message = "El costo de inscripción no puede ser negativo")
        private BigDecimal costoInscripcion;

        @NotNull(message = "El bloque es obligatorio")
        private Bloque bloque;

        private Integer capacidadReferencia;
        private String descripcion;
        private Boolean activo;
    }

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private String nombre;
        private Integer edadMin;
        private Integer edadMax;
        private String rangoEdad;
        private BigDecimal mensualidad;
        private BigDecimal costoInscripcion;
        private Bloque bloque;
        private Integer capacidadReferencia;
        private String descripcion;
        private Boolean activo;
    }
}
