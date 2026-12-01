package com.condorfood.pedido.service;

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

import com.condorfood.pedido.dto.PedidoDTO;
import com.condorfood.pedido.model.Pedido;
import com.condorfood.pedido.repository.PedidoRepository;

@ExtendWith(MockitoExtension.class)
class PedidoServiceTest {

    @Mock
    private PedidoRepository pedidoRepository;

    @InjectMocks
    private PedidoService pedidoService;

    @Test
    void crearPedido() {

        PedidoDTO dto = new PedidoDTO();
        dto.setTotal(15000.0);
        dto.setDireccionEntrega("Santiago");
        dto.setClienteNombre("Cliente Prueba");
        dto.setClienteCorreo("cliente@example.com");
        dto.setClienteTelefono("+56 9 1111 2222");
        dto.setComuna("Santiago");
        dto.setUsuarioId(1L);
        dto.setPagoId(2L);
        dto.setDeliveryId(3L);

        when(pedidoRepository.save(any(Pedido.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Pedido resultado = pedidoService.crearPedido(dto);

        assertNotNull(resultado);
        assertEquals(15000.0, resultado.getTotal());
        assertEquals("Santiago", resultado.getDireccionEntrega());
        assertEquals("Cliente Prueba", resultado.getClienteNombre());
        assertEquals("cliente@example.com", resultado.getClienteCorreo());
        assertEquals("Santiago", resultado.getComuna());
        assertNotNull(resultado.getFechaPedido());

        verify(pedidoRepository).save(any(Pedido.class));
    }

    @Test
    void listarPedidos() {

        when(pedidoRepository.findAll())
                .thenReturn(Arrays.asList(new Pedido(), new Pedido()));

        List<Pedido> resultado = pedidoService.listarPedidos();

        assertEquals(2, resultado.size());
        verify(pedidoRepository).findAll();
    }

    @Test
    void buscarPedido() {

        Pedido pedido = new Pedido();
        pedido.setId(1L);

        when(pedidoRepository.findById(1L))
                .thenReturn(Optional.of(pedido));

        Pedido resultado = pedidoService.buscarPedido(1L);

        assertNotNull(resultado);
        assertEquals(1L, resultado.getId());

        verify(pedidoRepository).findById(1L);
    }

    @Test
    void actualizarPedido() {

        Pedido existente = new Pedido();
        existente.setId(1L);

        PedidoDTO dto = new PedidoDTO();
        dto.setTotal(25000.0);
        dto.setDireccionEntrega("Providencia");
        dto.setUsuarioId(10L);
        dto.setPagoId(20L);
        dto.setDeliveryId(30L);

        when(pedidoRepository.findById(1L))
                .thenReturn(Optional.of(existente));

        when(pedidoRepository.save(any(Pedido.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Pedido resultado = pedidoService.actualizarPedido(1L, dto);

        assertNotNull(resultado);
        assertEquals(25000.0, resultado.getTotal());
        assertEquals("Providencia", resultado.getDireccionEntrega());

        verify(pedidoRepository).findById(1L);
        verify(pedidoRepository).save(any(Pedido.class));
    }

    @Test
    void actualizarPedidoNoExiste() {

        when(pedidoRepository.findById(1L))
                .thenReturn(Optional.empty());

        RuntimeException ex = assertThrows(
                RuntimeException.class,
                () -> pedidoService.actualizarPedido(1L, new PedidoDTO())
        );

        assertEquals("Pedido no encontrado", ex.getMessage());
    }

    @Test
    void eliminarPedido() {

        Pedido pedido = new Pedido();
        pedido.setId(1L);

        when(pedidoRepository.findById(1L))
                .thenReturn(Optional.of(pedido));

        doNothing().when(pedidoRepository).deleteById(1L);

        pedidoService.eliminarPedido(1L);

        verify(pedidoRepository).deleteById(1L);
    }

    @Test
    void eliminarPedidoNoExiste() {

        when(pedidoRepository.findById(1L))
                .thenReturn(Optional.empty());

        RuntimeException ex = assertThrows(
                RuntimeException.class,
                () -> pedidoService.eliminarPedido(1L)
        );

        assertEquals("Pedido no encontrado", ex.getMessage());
    }
}