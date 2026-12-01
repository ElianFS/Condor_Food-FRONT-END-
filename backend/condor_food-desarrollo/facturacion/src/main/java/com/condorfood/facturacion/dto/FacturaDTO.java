package com.condorfood.facturacion.dto;

import lombok.Data;

@Data
public class FacturaDTO {
    private Long pedidoId;
    private Double montoTotal;
}