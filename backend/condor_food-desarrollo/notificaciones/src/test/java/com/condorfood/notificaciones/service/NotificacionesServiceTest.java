package com.condorfood.notificaciones.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Arrays;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.condorfood.notificaciones.dto.NotificacionDTO;
import com.condorfood.notificaciones.model.Notificacion;
import com.condorfood.notificaciones.repository.NotificacionRepository;

@ExtendWith(MockitoExtension.class)
class NotificacionServiceTest {

    @Mock
    private NotificacionRepository repository;

    @InjectMocks
    private NotificacionService service;

    @Test
    void enviar() {
        NotificacionDTO dto = new NotificacionDTO();
        dto.setUsuarioEmail("test@mail.com");
        dto.setMensaje("hola");

        when(repository.save(any())).thenAnswer(i -> i.getArgument(0));

        Notificacion n = service.enviarNotificacion(dto);

        assertNotNull(n.getFechaEnvio());
        assertEquals("test@mail.com", n.getUsuarioEmail());
    }

    @Test
    void listar() {
        when(repository.findAll()).thenReturn(Arrays.asList(new Notificacion()));

        List<Notificacion> lista = service.obtenerTodas();

        assertEquals(1, lista.size());
    }
}