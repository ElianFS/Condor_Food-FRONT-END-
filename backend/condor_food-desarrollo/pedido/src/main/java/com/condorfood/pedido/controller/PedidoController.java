package com.condorfood.pedido.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.condorfood.pedido.dto.PedidoDTO;
import com.condorfood.pedido.model.Pedido;
import com.condorfood.pedido.service.PedidoService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@Tag(name = "PedidoController", description = "Controlador para gestionar pedidos y órdenes de compra")
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "*")
public class PedidoController {

    @Autowired
    private PedidoService pedidoService;

    //Crear pedido
    @PostMapping
    @Operation(summary = "Crear nuevo pedido", description = "Crea un nuevo pedido con los datos proporcionados")
    public Pedido crearPedido(@RequestBody PedidoDTO dto) {
        return pedidoService.crearPedido(dto);
    }

    //Listar pedidos
    @GetMapping
    @Operation(summary = "Listar todos los pedidos", description = "Devuelve una lista de todos los pedidos registrados")
    public List<Pedido> listarPedidos() {
        return pedidoService.listarPedidos();
    }

    //Actualizar pedido
    @PutMapping("/{id}")
    @Operation(summary = "Actualizar pedido", description = "Actualiza los datos de un pedido existente según su ID")
    public Pedido actualizarPedido(@PathVariable Long id, @RequestBody PedidoDTO dto) {
        return pedidoService.actualizarPedido(id, dto);
    }

    //Eliminar pedido
    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar pedido", description = "Elimina un pedido específico según su ID")
    public ResponseEntity<String> eliminarPedido(@PathVariable Long id) {
        pedidoService.eliminarPedido(id);

        return ResponseEntity.ok("Pedido eliminado correctamente");
    }
}
