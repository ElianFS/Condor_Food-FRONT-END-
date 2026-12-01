package com.condorfood.facturacion.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Arrays;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.condorfood.facturacion.dto.FacturaDTO;
import com.condorfood.facturacion.model.Factura;
import com.condorfood.facturacion.repository.FacturaRepository;

@ExtendWith(MockitoExtension.class)
class FacturaServiceTest {

    @Mock
    private FacturaRepository repository;

    @InjectMocks
    private FacturaService service;

    @Test
    void generar() {
        FacturaDTO dto = new FacturaDTO();
        dto.setPedidoId(1L);
        dto.setMontoTotal(5000.0);

        when(repository.save(any())).thenAnswer(i -> i.getArgument(0));

        Factura f = service.generarFactura(dto);

        assertNotNull(f.getFechaEmision());
    }

    @Test
    void listar() {
        when(repository.findAll()).thenReturn(Arrays.asList(new Factura()));

        List<Factura> lista = service.obtenerTodas();

        assertFalse(lista.isEmpty());
    }
}