package com.condorfood.pedido.model;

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
@Table(name = "pedidos")
@Data
public class Pedido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "fecha")
    private LocalDateTime fechaPedido;

    private Double total;

    @Enumerated(EnumType.STRING)
    private EstadoPedido estado;

    @Column(name = "direccion")
    private String direccionEntrega;

    @Column(name = "cliente_nombre")
    private String clienteNombre;

    @Column(name = "cliente_correo")
    private String clienteCorreo;

    @Column(name = "cliente_telefono")
    private String clienteTelefono;

    private String comuna;

    private Long usuarioId;

    private Long pagoId;

    private Long deliveryId;

}
