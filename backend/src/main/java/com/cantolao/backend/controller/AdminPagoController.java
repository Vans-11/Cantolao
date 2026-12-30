package com.cantolao.backend.controller;

import com.cantolao.backend.dto.PagoDto;
import com.cantolao.backend.entity.enums.EstadoPago;
import com.cantolao.backend.service.PagoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/pagos")
@RequiredArgsConstructor
public class AdminPagoController {

    private final PagoService pagoService;

    @GetMapping
    public ResponseEntity<List<PagoDto.Response>> listar(
            @RequestParam(required = false) Long inscripcionId,
            @RequestParam(required = false) Long alumnoId) {
        if (inscripcionId != null) {
            return ResponseEntity.ok(pagoService.listarPorInscripcion(inscripcionId));
        }
        if (alumnoId != null) {
            return ResponseEntity.ok(pagoService.listarPorAlumno(alumnoId));
        }
        return ResponseEntity.ok(pagoService.listarTodos());
    }

    @PostMapping
    public ResponseEntity<PagoDto.Response> crear(@Valid @RequestBody PagoDto.Request request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(pagoService.crear(request));
    }

    @PatchMapping("/{id}/estado")
    public ResponseEntity<PagoDto.Response> actualizarEstado(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        EstadoPago estado = EstadoPago.valueOf(body.get("estado"));
        String observacion = body.get("observacion");
        return ResponseEntity.ok(pagoService.actualizarEstado(id, estado, observacion));
    }
}
