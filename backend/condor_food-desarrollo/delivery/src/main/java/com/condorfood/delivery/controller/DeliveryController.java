package com.condorfood.delivery.controller;

import java.util.List;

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
import com.condorfood.delivery.dto.DeliveryDTO;
import com.condorfood.delivery.model.Delivery;
import com.condorfood.delivery.service.DeliveryService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.persistence.TableGenerator;




@RestController
@Tag(name = "DeliveryController", description = "Controlador para gestionar entregas y repartidores")
@RequestMapping("/api/delivery")
public class DeliveryController {

    @Autowired
    private DeliveryService deliveryService;

    //Crear delivery
    @PostMapping
    @Operation(summary = "Crear nuevo delivery", description = "Crea un nuevo delivery con los datos proporcionados")
    public Delivery crearDelivery(@RequestBody DeliveryDTO dto) {
        return deliveryService.crearDelivery(dto);
    
    }
    //Listar Todos los deliveries
    @GetMapping
    @Operation(summary = "Listar todos los deliveries", description = "Devuelve una lista de todos los deliveries registrados")
    public List<Delivery> listarDelivery() {
        return deliveryService.listarDelivery();
    }

    //Buscar delivery por ID
    @GetMapping("/{id}")
    @Operation(summary = "Buscar delivery por ID", description = "Devuelve un delivery específico según su ID")
    public Delivery buscarDelivery(@PathVariable Long id) {
        return deliveryService.buscarDelivery(id);
    }

    //Actualizar delivery
    @PutMapping("/{id}")
    @Operation(summary = "Actualizar delivery", description = "Actualiza los datos de un delivery existente según su ID")
    public Delivery actualizarDelivery(@PathVariable Long id, @RequestBody DeliveryDTO dto) {
        return deliveryService.actualizarDelivery(id, dto);
    }

    //Eliminar delivery
    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar delivery", description = "Elimina un delivery existente según su ID")
    public ResponseEntity<String> eliminarDelivery(@PathVariable Long id) {
        deliveryService.eliminarDelivery(id);

        return ResponseEntity.ok("Delivery eliminado con éxito");
    }

}
