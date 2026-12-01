package com.condorfood.delivery.model;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "delivery")
@Data
public class Delivery {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String patenteVehiculo;
    
    @Column(nullable = false)
    private String direccionEntrega;

    @Column(nullable = false)
    private String repartidorNombre;

    @Column(nullable = false)
    private long pedidoId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private EstadoEntrega estado;

    private LocalDateTime fechaEntrega;

    private LocalDateTime fechaSalida;
}
