package com.cantolao.backend.dto;

import com.cantolao.backend.entity.enums.EstadoInscripcion;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDate;

public class InscripcionDto {

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Request {
        @NotNull(message = "El alumno es obligatorio")
        private Long alumnoId;

        @NotNull(message = "La categoría es obligatoria")
        private Long categoriaId;

        @NotNull(message = "La fecha de inicio es obligatoria")
        private LocalDate fechaInicio;

        private LocalDate fechaFin;
        private EstadoInscripcion estado;
    }

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private Long alumnoId;
        private String alumnoNombreCompleto;
        private String alumnoDocumento;
        private Long categoriaId;
        private String categoriaNombre;
        private LocalDate fechaInicio;
        private LocalDate fechaFin;
        private EstadoInscripcion estado;
    }
}
