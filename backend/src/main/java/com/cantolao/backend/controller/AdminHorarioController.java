package com.cantolao.backend.controller;

import com.cantolao.backend.dto.HorarioDto;
import com.cantolao.backend.service.HorarioService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/horarios")
@RequiredArgsConstructor
public class AdminHorarioController {

    private final HorarioService horarioService;

    @GetMapping
    public ResponseEntity<List<HorarioDto.Response>> listarTodos() {
        return ResponseEntity.ok(horarioService.listarTodos());
    }

    @PostMapping
    public ResponseEntity<HorarioDto.Response> crear(@Valid @RequestBody HorarioDto.Request request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(horarioService.crear(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<HorarioDto.Response> actualizar(
            @PathVariable Long id,
            @Valid @RequestBody HorarioDto.Request request) {
        return ResponseEntity.ok(horarioService.actualizar(id, request));
    }

    @PatchMapping("/{id}/estado")
    public ResponseEntity<HorarioDto.Response> cambiarEstado(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> body) {
        boolean activo = Boolean.TRUE.equals(body.get("activo"));
        return ResponseEntity.ok(horarioService.cambiarEstado(id, activo));
    }
}
