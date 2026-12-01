package com.condorfood.inventario.controller;

import com.condorfood.inventario.dto.InventarioDTO;
import com.condorfood.inventario.model.Inventario;
import com.condorfood.inventario.service.InventarioService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@Tag(name = "InventarioController", description = "Controlador para gestionar el inventario de productos gastronómicos")
@RequestMapping("/api/inventario")
@CrossOrigin(origins = "*")
public class InventarioController {

    @Autowired
    private InventarioService service;

    @GetMapping
    @Operation(summary = "Listar todos los productos del inventario", description = "Devuelve una lista de todos los productos registrados en el inventario")
    public List<Inventario> listar() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar producto por ID", description = "Devuelve un producto específico según su ID")
    public Optional<Inventario> buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    @Operation(summary = "Crear nuevo producto", description = "Crea un nuevo producto en el inventario con los datos proporcionados")
    public Inventario crear(@RequestBody InventarioDTO dto) {
        Inventario nuevoInventario = new Inventario();
        nuevoInventario.setNombreProducto(dto.getNombreProducto());
        nuevoInventario.setDescripcion(dto.getDescripcion());
        nuevoInventario.setPrecio(dto.getPrecio());
        nuevoInventario.setCategoria(dto.getCategoria());
        nuevoInventario.setProoveedorId(dto.getProoveedorId());
        nuevoInventario.setStock(dto.getStock());
        nuevoInventario.setStockMinimo(dto.getStockMinimo());
        nuevoInventario.setImagen(dto.getImagen());

        return service.guardarInventario(nuevoInventario);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar producto", description = "Elimina un producto del inventario según su ID")
    public ResponseEntity<String> eliminar(@PathVariable Long id) {
        service.eliminarInventario(id);
        return ResponseEntity.ok("Inventario eliminado correctamente");
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar producto", description = "Actualiza los datos de un producto existente en el inventario según su ID")
    public Inventario actualizar(@PathVariable Long id, @RequestBody InventarioDTO dto) {
        return service.actualizarInventario(id, dto);
    }
}
