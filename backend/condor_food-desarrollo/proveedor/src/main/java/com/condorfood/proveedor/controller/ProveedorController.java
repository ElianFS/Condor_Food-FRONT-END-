package com.condorfood.proveedor.controller;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.condorfood.proveedor.dto.ProveedorDTO;
import com.condorfood.proveedor.model.Proveedor;
import com.condorfood.proveedor.service.ProveedorService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@Tag(name = "ProveedorController", description = "Controlador para gestionar proveedores y suministros")
@RequestMapping("/api/proveedores")
public class ProveedorController {

    @Autowired
    private ProveedorService proveedorService;

    @PostMapping 
    @Operation(summary = "Crear nuevo proveedor", description = "Crea un nuevo proveedor con los datos proporcionados")
    public Proveedor crearProveedor(@RequestBody ProveedorDTO proveedorDTO) {
        return proveedorService.crearProveedor(proveedorDTO);
    }

    @GetMapping
    @Operation(summary = "Listar todos los proveedores", description = "Devuelve una lista de todos los proveedores registrados")
    public List<Proveedor> listarProveedores() {
        return proveedorService.listarProveedores();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar proveedor por ID", description = "Devuelve un proveedor específico según su ID")
    public Proveedor buscarProveedor(@PathVariable Long id) {
        return proveedorService.buscarProveedor(id);
    }
    @PutMapping("/{id}")
    @Operation(summary = "Actualizar proveedor", description = "Actualiza los datos de un proveedor existente según su ID")
    public Proveedor actualizarProveedor(@PathVariable Long id, @RequestBody ProveedorDTO proveedorDTO) {
        return proveedorService.actualizarProveedor(id, proveedorDTO);
    }
    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar proveedor", description = "Elimina un proveedor específico según su ID")
    public void eliminarProveedor(@PathVariable Long id) {
        proveedorService.eliminarProveedor(id);
    }

}
