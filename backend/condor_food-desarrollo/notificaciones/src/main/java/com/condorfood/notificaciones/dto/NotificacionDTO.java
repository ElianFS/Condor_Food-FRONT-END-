package com.condorfood.notificaciones.dto;

import lombok.Data;

@Data
public class NotificacionDTO {
    private Long pedidoId;
    private String usuarioEmail;
    private String mensaje;
}