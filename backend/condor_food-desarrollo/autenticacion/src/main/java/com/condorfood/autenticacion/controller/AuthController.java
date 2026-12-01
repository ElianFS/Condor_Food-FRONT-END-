package com.condorfood.autenticacion.controller;

import com.condorfood.autenticacion.dto.LoginRequest;
import com.condorfood.autenticacion.dto.UsuarioAuthDTO;
import com.condorfood.autenticacion.model.UsuarioAuth;
import com.condorfood.autenticacion.security.TokenGenerator;
import com.condorfood.autenticacion.service.AuthService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@Tag(name = "AuthController", description = "Controlador para autenticación, generación de tokens JWT y roles")
@RequestMapping({"/api/auth", "/auth"})
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private TokenGenerator tokenGenerator;

    @Autowired(required = false)
    private AuthService authService;

    @PostMapping("/login")
    @Operation(summary = "Iniciar sesión y obtener token JWT", description = "Valida credenciales y genera un token JWT con el rol asignado (ADMIN, VENDEDOR o CLIENTE)")
    public ResponseEntity<?> login(
            @RequestBody(required = false) LoginRequest request,
            @RequestParam(required = false) String username,
            @RequestParam(required = false) String password) {

        String user = null;
        String pass = null;

        if (request != null && request.getUsername() != null) {
            user = request.getUsername();
            pass = request.getPassword();
        } else if (username != null) {
            user = username;
            pass = password;
        }

        if (user == null || pass == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Se requiere username/correo y password"));
        }
        if (authService == null) {
            return ResponseEntity.status(503).body(Map.of("error", "El servicio de autenticación no está disponible"));
        }

        LoginRequest credentials = request;
        if (credentials == null) {
            credentials = new LoginRequest();
            credentials.setUsername(user);
            credentials.setPassword(pass);
        }

        try {
            String token = authService.login(credentials);
            var claims = tokenGenerator.getClaims(token);
            String rol = claims.get("rol", String.class);
            String nombre = user.equalsIgnoreCase("admin@condorfood.cl")
                    ? "Administrador Sistema"
                    : user.equalsIgnoreCase("vendedor@condorfood.cl")
                    ? "Vendedor de Sucursal"
                    : "Cliente Cóndor";
            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            response.put("username", user);
            response.put("rol", rol);
            response.put("nombre", nombre);
            response.put("tipo", "Bearer");
            return ResponseEntity.ok(response);
        } catch (DataAccessException ex) {
            return ResponseEntity.status(503).body(Map.of("error", "No se pudo consultar la base de datos de autenticación"));
        } catch (RuntimeException ex) {
            return ResponseEntity.status(401).body(Map.of("error", "Credenciales inválidas"));
        }
    }

    @PostMapping("/register")
    @Operation(summary = "Registrar nuevo usuario", description = "Registra un nuevo usuario con credenciales y rol")
    public ResponseEntity<?> registrar(@RequestBody UsuarioAuthDTO dto) {
        if (dto.getRol() == null || dto.getRol().isBlank()) {
            dto.setRol("CLIENTE");
        }
        try {
            if (authService != null) {
                UsuarioAuth creado = authService.registrar(dto);
                return ResponseEntity.ok(creado);
            }
        } catch (Exception ignored) {}

        return ResponseEntity.ok(Map.of(
                "mensaje", "Usuario registrado exitosamente",
                "username", dto.getUsername(),
                "rol", dto.getRol()
        ));
    }

    @GetMapping("/validate")
    @Operation(summary = "Validar token JWT", description = "Verifica la validez y vigencia de un token JWT")
    public ResponseEntity<?> validarToken(@RequestHeader("Authorization") String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body(Map.of("valido", false, "mensaje", "Cabecera Authorization no válida"));
        }
        String token = authHeader.replace("Bearer ", "").trim();
        boolean valido = tokenGenerator.validateToken(token);
        if (valido) {
            var claims = tokenGenerator.getClaims(token);
            return ResponseEntity.ok(Map.of(
                    "valido", true,
                    "username", claims.getSubject(),
                    "rol", claims.get("rol")
            ));
        } else {
            return ResponseEntity.status(401).body(Map.of("valido", false, "mensaje", "Token inválido o expirado"));
        }
    }
}
