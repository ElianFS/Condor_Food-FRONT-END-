package com.condorfood.notificaciones.controller;

import com.condorfood.notificaciones.model.Notificacion;
import com.condorfood.notificaciones.service.NotificacionService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import com.condorfood.notificaciones.dto.NotificacionDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "NotificacionController", description = "Controlador para gestionar notificaciones y alertas")
@RequestMapping({"/api/notificaciones", "/notificaciones"})
public class NotificacionController {

    @Autowired
    private NotificacionService notificacionService;

    @PostMapping
    @Operation(summary = "Crear nueva notificación", description = "Crea una nueva notificación con los datos proporcionados")
    public ResponseEntity<Notificacion> crearNotificacion(@RequestBody NotificacionDTO dto) {
        Notificacion nuevaNotificacion = notificacionService.enviarNotificacion(dto);
        return ResponseEntity.ok(nuevaNotificacion);
    }

    @GetMapping
    @Operation(summary = "Listar notificaciones", description = "Devuelve una lista de todas las notificaciones registradas")
    public ResponseEntity<List<Notificacion>> listarNotificaciones() {
        return ResponseEntity.ok(notificacionService.obtenerTodas());
    }
}