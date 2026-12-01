package com.condorfood.facturacion.controller;

import com.condorfood.facturacion.model.Factura;
import com.condorfood.facturacion.service.FacturaService;
import com.condorfood.facturacion.dto.FacturaDTO;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "FacturaController", description = "Controlador para gestionar facturas y boletas electrónicas")
@RequestMapping({"/api/facturas", "/facturas"})
@CrossOrigin(origins = "*")
public class FacturaController {

    @Autowired
    private FacturaService facturaService;

    @PostMapping
    @Operation(summary = "Crear nueva factura", description = "Crea una nueva factura con los datos proporcionados")
    public ResponseEntity<Factura> crearFactura(@RequestBody FacturaDTO facturaDTO) {
        Factura factura = facturaService.generarFactura(facturaDTO);
        return ResponseEntity.ok(factura);
    }

    @GetMapping
    @Operation(summary = "Listar todas las facturas", description = "Devuelve una lista de todas las facturas registradas")
    public ResponseEntity<List<Factura>> listarFacturas() {
        return ResponseEntity.ok(facturaService.obtenerTodas());
    }
    
    @GetMapping("/{id}")
    @Operation(summary = "Obtener factura por ID", description = "Devuelve una factura específica según su ID")
    public ResponseEntity<Factura> obtenerFactura(@PathVariable Long id) {
        Factura factura = facturaService.obtenerPorId(id);
        if (factura != null) {
            return ResponseEntity.ok(factura);
        }
        return ResponseEntity.notFound().build();
    }
}
