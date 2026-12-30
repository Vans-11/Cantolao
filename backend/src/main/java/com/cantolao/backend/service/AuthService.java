package com.cantolao.backend.service;

import com.cantolao.backend.dto.AuthDto;
import com.cantolao.backend.entity.Administrador;
import com.cantolao.backend.repository.AdministradorRepository;
import com.cantolao.backend.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final AdministradorRepository administradorRepository;
    private final JwtService jwtService;

    public AuthDto.LoginResponse login(AuthDto.LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );

        Administrador admin = administradorRepository.findByUsername(request.getUsername())
                .orElseThrow();
        String token = jwtService.generateToken(admin.getUsername());

        return AuthDto.LoginResponse.builder()
                .token(token)
                .username(admin.getUsername())
                .nombreCompleto(admin.getNombreCompleto())
                .build();
    }
}
