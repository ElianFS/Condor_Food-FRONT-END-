package com.condorfood.proveedor.service;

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

import com.condorfood.proveedor.model.Proveedor;
import com.condorfood.proveedor.repository.ProveedorRepository;

@ExtendWith(MockitoExtension.class)
class ProveedorServiceTest {

    @Mock
    private ProveedorRepository repository;

    @InjectMocks
    private ProveedorService service;

    @Test
    void listar() {
        when(repository.findAll()).thenReturn(Arrays.asList(new Proveedor()));

        List<Proveedor> lista = service.listarProveedores();

        assertEquals(1, lista.size());
    }

    @Test
    void buscar() {
        Proveedor p = new Proveedor();
        p.setIdProveedor(1L);

        when(repository.findById(1L)).thenReturn(Optional.of(p));

        Proveedor resultado = service.buscarProveedor(1L);

        assertEquals(1L, resultado.getIdProveedor());
    }

    @Test
    void eliminar() {
        Proveedor p = new Proveedor();
        p.setIdProveedor(1L);

        when(repository.findById(1L)).thenReturn(Optional.of(p));
        doNothing().when(repository).deleteById(1L);

        service.eliminarProveedor(1L);

        verify(repository).deleteById(1L);
    }
}