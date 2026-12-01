package com.condorfood.delivery.dto;

import com.condorfood.delivery.model.EstadoEntrega;

import lombok.Data;

@Data
public class DeliveryDTO {


    private String patenteVehiculo;
    
    private String direccionEntrega;

    private String repartidorNombre;

    private long pedidoId;

    private EstadoEntrega estado;


}
