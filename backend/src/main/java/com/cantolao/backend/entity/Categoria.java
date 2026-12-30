package com.cantolao.backend.entity;

import com.cantolao.backend.entity.enums.Bloque;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;

@Entity
@Table(name = "categoria")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class Categoria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String nombre;

    @Column(name = "edad_min", nullable = false)
    private Integer edadMin;

    @Column(name = "edad_max", nullable = false)
    private Integer edadMax;

    @Column(name = "rango_edad", nullable = false, length = 30)
    private String rangoEdad;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal mensualidad;

    @Column(name = "costo_inscripcion", nullable = false, precision = 10, scale = 2)
    private BigDecimal costoInscripcion;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Bloque bloque;

    @Column(name = "capacidad_referencia")
    private Integer capacidadReferencia;

    @Column(columnDefinition = "TEXT")
    private String descripcion;

    @Column(nullable = false)
    @Builder.Default
    private Boolean activo = true;
}
