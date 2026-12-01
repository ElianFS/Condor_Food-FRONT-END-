package com.condorfood.facturacion.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class Factura {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long pedidoId;
    
    private Double montoTotal;
    
    private LocalDateTime fechaEmision;
    
    private String estado; 
}
