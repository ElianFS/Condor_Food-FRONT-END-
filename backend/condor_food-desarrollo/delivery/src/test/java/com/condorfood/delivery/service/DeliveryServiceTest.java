package com.condorfood.delivery.service;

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

import com.condorfood.delivery.dto.DeliveryDTO;
import com.condorfood.delivery.model.Delivery;
import com.condorfood.delivery.repository.DeliveryRepository;

@ExtendWith(MockitoExtension.class)
class DeliveryServiceTest {

    @Mock
    private DeliveryRepository repository;

    @InjectMocks
    private DeliveryService service;

    @Test
    void crear() {
        DeliveryDTO dto = new DeliveryDTO();

        when(repository.save(any())).thenAnswer(i -> i.getArgument(0));

        Delivery resultado = service.crearDelivery(dto);

        assertNotNull(resultado);
    }

    @Test
    void listar() {
        when(repository.findAll()).thenReturn(Arrays.asList(new Delivery()));

        List<Delivery> resultado = service.listarDelivery();

        assertEquals(1, resultado.size());
    }

    @Test
    void buscar() {
        Delivery d = new Delivery();
        d.setId(1L);

        when(repository.findById(1L)).thenReturn(Optional.of(d));

        Delivery resultado = service.buscarDelivery(1L);

        assertEquals(1L, resultado.getId());
    }

    @Test
    void eliminar() {
        doNothing().when(repository).deleteById(1L);

        service.eliminarDelivery(1L);

        verify(repository).deleteById(1L);
    }
}