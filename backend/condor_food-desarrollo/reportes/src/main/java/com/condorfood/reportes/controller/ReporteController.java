package com.condorfood.reportes.controller;

import com.condorfood.reportes.model.Reporte;
import com.condorfood.reportes.service.ReporteService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import com.condorfood.reportes.dto.ReporteDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "ReporteController", description = "Controlador para gestionar reportes y estadísticas")
@RequestMapping({"/api/reportes", "/reportes"})
public class ReporteController {

    @Autowired
    private ReporteService reporteService;

    @PostMapping
    @Operation(summary = "Generar reporte", description = "Crea un nuevo reporte con los datos proporcionados")
    public ResponseEntity<Reporte> generarReporte(@RequestBody ReporteDTO dto) {
        Reporte nuevoReporte = reporteService.crearReporte(dto);
        return ResponseEntity.ok(nuevoReporte);
    }

    @GetMapping
    @Operation(summary = "Listar reportes", description = "Devuelve una lista de todos los reportes generados")
    public ResponseEntity<List<Reporte>> listarReportes() {
        return ResponseEntity.ok(reporteService.obtenerTodos());
    }

    @GetMapping("/estadisticas/pedidos-totales")
    @Operation(summary = "Obtener total de pedidos", description = "Devuelve la cantidad total de pedidos realizados")
    public ResponseEntity<Integer> obtenerTotalPedidos() {
        return ResponseEntity.ok(reporteService.obtenerCantidadPedidosTotales());
    }
}