package com.condorfood.pago.service;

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

import com.condorfood.pagos.model.Pago;
import com.condorfood.pagos.repository.PagoRepository;
import com.condorfood.pagos.service.PagoService;

@ExtendWith(MockitoExtension.class)
class PagoServiceTest {

    @Mock
    private PagoRepository repository;

    @InjectMocks
    private PagoService service;

    @Test
    void listarTodos() {
        when(repository.findAll()).thenReturn(Arrays.asList(new Pago(), new Pago()));

        List<Pago> resultado = service.listarTodos();

        assertEquals(2, resultado.size());
        verify(repository).findAll();
    }

    @Test
    void procesarPago() {
        Pago pago = new Pago();
        pago.setMonto(1000.0);

        when(repository.save(any(Pago.class)))
                .thenAnswer(i -> i.getArgument(0));

        Pago resultado = service.procesarPago(pago);

        assertNotNull(resultado.getFechaPago());
        assertNotNull(resultado.getTransaccionId());
        assertNotNull(resultado.getEstado());

        verify(repository).save(any(Pago.class));
    }

    @Test
    void obtenerPago() {
        Pago pago = new Pago();
        pago.setId(1L);

        when(repository.findById(1L)).thenReturn(Optional.of(pago));

        Pago resultado = service.obtenerPago(1L);

        assertEquals(1L, resultado.getId());
    }

    @Test
    void eliminarPago() {
        doNothing().when(repository).deleteById(1L);

        service.eliminarPago(1L);

        verify(repository).deleteById(1L);
    }
}