package com.cantolao.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalTime;

public class HorarioDto {

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Request {
        @NotNull(message = "La categoría es obligatoria")
        private Long categoriaId;

        @NotBlank(message = "Los días de entrenamiento son obligatorios")
        private String diaSemana;

        @NotNull(message = "La hora de inicio es obligatoria")
        private LocalTime horaInicio;

        @NotNull(message = "La hora de finalización es obligatoria")
        private LocalTime horaFin;

        @NotBlank(message = "El lugar es obligatorio")
        private String lugar;

        private Boolean activo;
    }

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private Long categoriaId;
        private String categoriaNombre;
        private String bloque;
        private String diaSemana;
        private LocalTime horaInicio;
        private LocalTime horaFin;
        private String lugar;
        private Boolean activo;
    }
}
