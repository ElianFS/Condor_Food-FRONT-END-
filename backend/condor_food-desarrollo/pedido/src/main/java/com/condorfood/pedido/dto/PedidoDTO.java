package com.condorfood.pedido.dto;

import com.condorfood.pedido.model.EstadoPedido;

import lombok.Data;

@Data
public class PedidoDTO {

    private Long id;

    private String fechaPedido;

    private Double total;

    private EstadoPedido estado;

    private String direccionEntrega;

    private String clienteNombre;

    private String clienteCorreo;

    private String clienteTelefono;

    private String comuna;

    private Long usuarioId;

    private Long pagoId;

    private Long deliveryId;

}
