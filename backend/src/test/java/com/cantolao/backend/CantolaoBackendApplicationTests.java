package com.cantolao.backend;

import com.cantolao.backend.dto.*;
import com.cantolao.backend.entity.enums.ConceptoPago;
import com.cantolao.backend.entity.enums.EstadoPago;
import com.cantolao.backend.entity.enums.MetodoPago;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class CantolaoBackendApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void flujoCompletoPublicoYAdminConReglasDeNegocio() throws Exception {
        // 1. Endpoints públicos funcionan sin autenticación
        MvcResult catResult = mockMvc.perform(get("/api/public/categorias"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(7)))
                .andReturn();

        JsonNode categorias = objectMapper.readTree(catResult.getResponse().getContentAsString());
        long sub8Id = categorias.get(0).get("id").asLong();

        mockMvc.perform(get("/api/public/horarios"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(7))));

        // Solicitud de clase gratuita desde web pública
        SolicitudClaseDto.PublicRequest solReq = SolicitudClaseDto.PublicRequest.builder()
                .nombresAlumno("Mateo Quispe")
                .categoriaId(sub8Id)
                .nombreApoderado("Carlos Quispe")
                .telefono("987654321")
                .build();

        mockMvc.perform(post("/api/public/solicitudes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(solReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.estado").value("PENDIENTE"));

        // 2. Endpoint administrativo sin token es rechazado
        mockMvc.perform(get("/api/admin/dashboard"))
                .andExpect(status().isForbidden());

        // 3. Login administrativo devuelve JWT
        AuthDto.LoginRequest loginReq = new AuthDto.LoginRequest("admin", "admin123");
        MvcResult loginRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andReturn();

        String token = objectMapper.readTree(loginRes.getResponse().getContentAsString()).get("token").asText();

        // 4. Registrar alumno
        AlumnoDto.Request alumnoReq = AlumnoDto.Request.builder()
                .nombres("Lucas")
                .apellidos("Pérez")
                .fechaNacimiento(LocalDate.of(2018, 5, 10))
                .documentoIdentidad("78945612")
                .nombreApoderado("María Pérez")
                .telefonoApoderado("999111222")
                .build();

        MvcResult alumnoRes = mockMvc.perform(post("/api/admin/alumnos")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(alumnoReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.activo").value(true))
                .andReturn();

        long alumnoId = objectMapper.readTree(alumnoRes.getResponse().getContentAsString()).get("id").asLong();

        // 5. Registrar inscripción activa
        InscripcionDto.Request inscReq = InscripcionDto.Request.builder()
                .alumnoId(alumnoId)
                .categoriaId(sub8Id)
                .fechaInicio(LocalDate.now())
                .build();

        MvcResult inscRes = mockMvc.perform(post("/api/admin/inscripciones")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(inscReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.estado").value("ACTIVA"))
                .andReturn();

        long inscripcionId = objectMapper.readTree(inscRes.getResponse().getContentAsString()).get("id").asLong();

        // Regla: Un alumno no puede tener dos inscripciones activas simultáneamente
        mockMvc.perform(post("/api/admin/inscripciones")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(inscReq)))
                .andExpect(status().isBadRequest());

        // 6. Registrar pago vinculado a la inscripción
        PagoDto.Request pagoReq = PagoDto.Request.builder()
                .inscripcionId(inscripcionId)
                .concepto(ConceptoPago.MENSUALIDAD)
                .monto(new BigDecimal("120.00"))
                .mes(12)
                .anio(2026)
                .metodoPago(MetodoPago.YAPE)
                .estado(EstadoPago.PAGADO)
                .build();

        mockMvc.perform(post("/api/admin/pagos")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(pagoReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.estado").value("PAGADO"));

        // 7. Consultar dashboard con indicadores reales
        mockMvc.perform(get("/api/admin/dashboard")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalAlumnos").value(1))
                .andExpect(jsonPath("$.inscripcionesActivas").value(1))
                .andExpect(jsonPath("$.pagosRealizados").value(1))
                .andExpect(jsonPath("$.solicitudesPendientes").value(1));
    }
}
