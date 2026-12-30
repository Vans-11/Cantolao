package com.cantolao.backend.dto;

import com.cantolao.backend.entity.enums.EstadoSolicitud;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDateTime;

public class SolicitudClaseDto {

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class PublicRequest {
        @NotBlank(message = "Los nombres del alumno son obligatorios")
        private String nombresAlumno;

        @NotNull(message = "La categoría de interés es obligatoria")
        private Long categoriaId;

        @NotBlank(message = "El nombre del apoderado es obligatorio")
        private String nombreApoderado;

        @NotBlank(message = "El número de teléfono es obligatorio")
        private String telefono;

        private String mensaje;
    }

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class AdminUpdateRequest {
        @NotNull(message = "El estado es obligatorio")
        private EstadoSolicitud estado;

        private String observacionAdmin;
    }

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private String nombresAlumno;
        private Long categoriaId;
        private String categoriaNombre;
        private String nombreApoderado;
        private String telefono;
        private String mensaje;
        private LocalDateTime fechaSolicitud;
        private EstadoSolicitud estado;
        private String observacionAdmin;
    }
}
