package com.condorfood.pagos.dto;

import lombok.Data;

@Data
public class PagoDTO {
    
    private Double monto;
    private String metodoPago;
    
    private Long pedidoId; 
}
