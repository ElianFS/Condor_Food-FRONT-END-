package com.condorfood.inventario.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.condorfood.inventario.dto.InventarioDTO;
import com.condorfood.inventario.model.Inventario;
import com.condorfood.inventario.repository.InventarioRepository;

@ExtendWith(MockitoExtension.class)
class InventarioServiceTest {

    @Mock
    private InventarioRepository repository;

    @InjectMocks
    private InventarioService service;

    @Test
    void listarTodos() {
        when(repository.findAll()).thenReturn(Arrays.asList(new Inventario(), new Inventario()));

        List<Inventario> resultado = service.listarTodos();

        assertEquals(2, resultado.size());
    }

    @Test
    void buscarPorId() {
        Inventario inv = new Inventario();
        inv.setId(1L);

        when(repository.findById(1L)).thenReturn(Optional.of(inv));

        Optional<Inventario> resultado = service.buscarPorId(1L);

        assertTrue(resultado.isPresent());
    }

    @Test
    void guardar() {
        Inventario inv = new Inventario();

        when(repository.save(any())).thenReturn(inv);

        Inventario resultado = service.guardarInventario(inv);

        assertNotNull(resultado);
    }

    @Test
    void actualizarInventario() {
        Inventario inv = new Inventario();
        inv.setId(1L);

        InventarioDTO dto = new InventarioDTO();
        dto.setNombreProducto("Arroz");
        dto.setDescripcion("Grano");
        dto.setPrecio(1000.0);
        dto.setCategoria("hamburguesas");
        dto.setStock(15);
        dto.setStockMinimo(4);
        dto.setImagen("producto.jpg");

        when(repository.findById(1L)).thenReturn(Optional.of(inv));
        when(repository.save(any())).thenReturn(inv);

        Inventario resultado = service.actualizarInventario(1L, dto);

        assertNotNull(resultado);
        assertEquals("hamburguesas", resultado.getCategoria());
        assertEquals(15, resultado.getStock());
        assertEquals(4, resultado.getStockMinimo());
        assertEquals("producto.jpg", resultado.getImagen());
    }
}