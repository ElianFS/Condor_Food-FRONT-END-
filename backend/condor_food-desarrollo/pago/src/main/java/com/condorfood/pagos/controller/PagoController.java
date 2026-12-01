package com.condorfood.pagos.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.condorfood.pagos.dto.PagoDTO;
import com.condorfood.pagos.model.Pago;
import com.condorfood.pagos.service.PagoService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@Tag(name = "PagoController", description = "Controlador para gestionar pagos")
@RequestMapping("/api/pagos")
public class PagoController {
    @Autowired
    private PagoService service;

    @GetMapping("/{id}")
    @Operation(summary = "Obtener pago por ID", description = "Devuelve un pago específico según su ID")
    public ResponseEntity<Pago> obtenerPorId(@PathVariable Long id) {
        Pago pago = service.obtenerPago(id);
        if (pago != null) {
            return ResponseEntity.ok(pago);
        } else {
            return ResponseEntity.notFound().build();
        }   
    }

    @GetMapping
    @Operation(summary = "Listar todos los pagos", description = "Devuelve una lista de todos los pagos registrados")
    public ResponseEntity<?> listarTodos() {
        return ResponseEntity.ok(service.listarTodos());
    }

    @PostMapping
    @Operation(summary = "Crear nuevo pago", description = "Crea un nuevo pago con los datos proporcionados")
    public ResponseEntity<Pago> crear(@RequestBody PagoDTO dto) {
        Pago nuevoPago = new Pago();
        
        nuevoPago.setMonto(dto.getMonto());
        nuevoPago.setMetodoPago(dto.getMetodoPago());
        nuevoPago.setPedidoId(dto.getPedidoId());

        return ResponseEntity.status(201).body(service.procesarPago(nuevoPago));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar pago", description = "Actualiza un pago existente con los datos proporcionados")
    public ResponseEntity<Pago> actualizar(@PathVariable Long id, @RequestBody PagoDTO dto) {
        Pago pagoActualizado = service.actualizarPago(id, dto);
        if (pagoActualizado != null) {
            return ResponseEntity.ok(pagoActualizado);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar pago", description = "Elimina un pago específico según su ID")
    public ResponseEntity<String> eliminar(@PathVariable Long id) {
        service.eliminarPago(id);
        return ResponseEntity.ok("Pago eliminado correctamente");
    }

    
}
