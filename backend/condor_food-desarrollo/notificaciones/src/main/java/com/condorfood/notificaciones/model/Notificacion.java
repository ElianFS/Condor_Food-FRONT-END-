package com.condorfood.notificaciones.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class Notificacion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long pedidoId;
    
    private String usuarioEmail;
    
    private String mensaje;
    
    private LocalDateTime fechaEnvio;
}