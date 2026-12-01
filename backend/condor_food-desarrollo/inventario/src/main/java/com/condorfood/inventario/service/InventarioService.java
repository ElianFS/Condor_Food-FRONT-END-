package com.condorfood.inventario.service;

import com.condorfood.inventario.dto.InventarioDTO;
import com.condorfood.inventario.model.Inventario;
import com.condorfood.inventario.repository.InventarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class InventarioService {

    @Autowired
    private InventarioRepository repository;

    public List<Inventario> listarTodos() {
        return repository.findAll();
    }

    public Optional<Inventario> buscarPorId(Long id) {
        return repository.findById(id);
    }

    public Inventario guardarInventario(Inventario inventario) {
        return repository.save(inventario);
    }

    public void eliminarInventario(Long id) {
        repository.deleteById(id);
    }

    public Inventario actualizarInventario(Long id, InventarioDTO dto) {
        Optional<Inventario> inventarioExistente = repository.findById(id);

        if (inventarioExistente.isPresent()) {
            Inventario inventario = inventarioExistente.get();
            inventario.setNombreProducto(dto.getNombreProducto());
            inventario.setDescripcion(dto.getDescripcion());
            inventario.setPrecio(dto.getPrecio());
            inventario.setCategoria(dto.getCategoria());
            inventario.setProoveedorId(dto.getProoveedorId());
            inventario.setStock(dto.getStock());
            inventario.setStockMinimo(dto.getStockMinimo());
            inventario.setImagen(dto.getImagen());
            return repository.save(inventario);
        }
        return null;
    }
}
