package com.cantolao.backend.controller;

import com.cantolao.backend.dto.CategoriaDto;
import com.cantolao.backend.dto.HorarioDto;
import com.cantolao.backend.dto.SolicitudClaseDto;
import com.cantolao.backend.service.CategoriaService;
import com.cantolao.backend.service.HorarioService;
import com.cantolao.backend.service.SolicitudClaseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {

    private final CategoriaService categoriaService;
    private final HorarioService horarioService;
    private final SolicitudClaseService solicitudClaseService;

    @GetMapping("/categorias")
    public ResponseEntity<List<CategoriaDto.Response>> listarCategoriasActivas() {
        return ResponseEntity.ok(categoriaService.listarActivas());
    }

    @GetMapping("/horarios")
    public ResponseEntity<List<HorarioDto.Response>> listarHorariosActivos() {
        return ResponseEntity.ok(horarioService.listarActivosPublicos());
    }

    @PostMapping("/solicitudes")
    public ResponseEntity<SolicitudClaseDto.Response> crearSolicitud(
            @Valid @RequestBody SolicitudClaseDto.PublicRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(solicitudClaseService.crearPublica(request));
    }
}
