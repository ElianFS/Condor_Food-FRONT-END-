package com.condorfood.notificaciones.service;

import com.condorfood.notificaciones.model.Notificacion;
import com.condorfood.notificaciones.repository.NotificacionRepository;
import com.condorfood.notificaciones.dto.NotificacionDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificacionService {

    @Autowired
    private NotificacionRepository notificacionRepository;

    public Notificacion enviarNotificacion(NotificacionDTO dto) {
        Notificacion notificacion = new Notificacion();
        notificacion.setPedidoId(dto.getPedidoId());
        notificacion.setUsuarioEmail(dto.getUsuarioEmail());
        notificacion.setMensaje(dto.getMensaje());
        notificacion.setFechaEnvio(LocalDateTime.now());
        
        // Aquí se imprime en la consola del servidor simulando el envío
        System.out.println("Enviando correo a " + dto.getUsuarioEmail() + ": " + dto.getMensaje());
        
        return notificacionRepository.save(notificacion);
    }

    public List<Notificacion> obtenerTodas() {
        return notificacionRepository.findAll();
    }
}
