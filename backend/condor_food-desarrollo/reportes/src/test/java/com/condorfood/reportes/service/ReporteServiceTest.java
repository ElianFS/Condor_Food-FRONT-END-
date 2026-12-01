package com.condorfood.reportes.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Arrays;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.condorfood.reportes.dto.ReporteDTO;
import com.condorfood.reportes.model.Reporte;
import com.condorfood.reportes.repository.ReporteRepository;
import com.condorfood.reportes.client.PedidoClient;
import com.condorfood.reportes.client.FacturacionClient;

@ExtendWith(MockitoExtension.class)
class ReporteServiceTest {

    @Mock
    private ReporteRepository repository;

    @Mock
    private PedidoClient pedidoClient;

    @Mock
    private FacturacionClient facturacionClient;

    @InjectMocks
    private ReporteService service;

    @Test
    void crear() {
        ReporteDTO dto = new ReporteDTO();

        when(repository.save(any())).thenAnswer(i -> i.getArgument(0));

        Reporte r = service.crearReporte(dto);

        assertNotNull(r.getFechaGeneracion());
    }

    @Test
    void listar() {
        when(repository.findAll()).thenReturn(Arrays.asList(new Reporte()));

        List<Reporte> lista = service.obtenerTodos();

        assertEquals(1, lista.size());
    }

    @Test
    void pedidosTotales() {
        when(pedidoClient.obtenerTodosLosPedidos())
                .thenReturn(Arrays.asList(new Object(), new Object()));

        int resultado = service.obtenerCantidadPedidosTotales();

        assertEquals(2, resultado);
    }
}