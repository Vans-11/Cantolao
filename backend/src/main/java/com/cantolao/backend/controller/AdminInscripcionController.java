package com.cantolao.backend.controller;

import com.cantolao.backend.dto.InscripcionDto;
import com.cantolao.backend.service.InscripcionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/inscripciones")
@RequiredArgsConstructor
public class AdminInscripcionController {

    private final InscripcionService inscripcionService;

    @GetMapping
    public ResponseEntity<List<InscripcionDto.Response>> listarTodas(
            @RequestParam(required = false) Long alumnoId) {
        if (alumnoId != null) {
            return ResponseEntity.ok(inscripcionService.listarPorAlumno(alumnoId));
        }
        return ResponseEntity.ok(inscripcionService.listarTodas());
    }

    @PostMapping
    public ResponseEntity<InscripcionDto.Response> crear(@Valid @RequestBody InscripcionDto.Request request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(inscripcionService.crear(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<InscripcionDto.Response> actualizar(
            @PathVariable Long id,
            @Valid @RequestBody InscripcionDto.Request request) {
        return ResponseEntity.ok(inscripcionService.actualizar(id, request));
    }

    @PatchMapping("/{id}/finalizar")
    public ResponseEntity<InscripcionDto.Response> finalizar(@PathVariable Long id) {
        return ResponseEntity.ok(inscripcionService.finalizar(id));
    }
}
