package com.cantolao.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDate;

public class AlumnoDto {

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Request {
        @NotBlank(message = "Los nombres son obligatorios")
        private String nombres;

        @NotBlank(message = "Los apellidos son obligatorios")
        private String apellidos;

        @NotNull(message = "La fecha de nacimiento es obligatoria")
        private LocalDate fechaNacimiento;

        @NotBlank(message = "El documento de identidad es obligatorio")
        private String documentoIdentidad;

        @NotBlank(message = "El nombre del apoderado es obligatorio")
        private String nombreApoderado;

        @NotBlank(message = "El teléfono del apoderado es obligatorio")
        private String telefonoApoderado;

        private Boolean activo;
    }

    @Getter @Setter
    @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private String nombres;
        private String apellidos;
        private LocalDate fechaNacimiento;
        private String documentoIdentidad;
        private String nombreApoderado;
        private String telefonoApoderado;
        private LocalDate fechaRegistro;
        private Boolean activo;
    }
}
