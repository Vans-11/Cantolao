package com.cantolao.backend.controller;

import com.cantolao.backend.dto.AlumnoDto;
import com.cantolao.backend.service.AlumnoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/alumnos")
@RequiredArgsConstructor
public class AdminAlumnoController {

    private final AlumnoService alumnoService;

    @GetMapping
    public ResponseEntity<List<AlumnoDto.Response>> buscar(@RequestParam(required = false) String q) {
        return ResponseEntity.ok(alumnoService.buscar(q));
    }

    @GetMapping("/{id}")
    public ResponseEntity<AlumnoDto.Response> obtener(@PathVariable Long id) {
        return ResponseEntity.ok(alumnoService.obtenerPorId(id));
    }

    @PostMapping
    public ResponseEntity<AlumnoDto.Response> crear(@Valid @RequestBody AlumnoDto.Request request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(alumnoService.crear(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<AlumnoDto.Response> actualizar(
            @PathVariable Long id,
            @Valid @RequestBody AlumnoDto.Request request) {
        return ResponseEntity.ok(alumnoService.actualizar(id, request));
    }

    @PatchMapping("/{id}/estado")
    public ResponseEntity<AlumnoDto.Response> cambiarEstado(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> body) {
        boolean activo = Boolean.TRUE.equals(body.get("activo"));
        return ResponseEntity.ok(alumnoService.cambiarEstado(id, activo));
    }
}
