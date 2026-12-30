package com.cantolao.backend.controller;

import com.cantolao.backend.dto.SolicitudClaseDto;
import com.cantolao.backend.service.SolicitudClaseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/solicitudes")
@RequiredArgsConstructor
public class AdminSolicitudController {

    private final SolicitudClaseService solicitudClaseService;

    @GetMapping
    public ResponseEntity<List<SolicitudClaseDto.Response>> listarTodas() {
        return ResponseEntity.ok(solicitudClaseService.listarTodas());
    }

    @PatchMapping("/{id}/estado")
    public ResponseEntity<SolicitudClaseDto.Response> actualizarEstado(
            @PathVariable Long id,
            @Valid @RequestBody SolicitudClaseDto.AdminUpdateRequest request) {
        return ResponseEntity.ok(solicitudClaseService.actualizarEstado(id, request));
    }
}
