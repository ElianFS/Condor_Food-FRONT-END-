package com.condorfood.reportes.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class Reporte {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String tipoReporte; // Ejemplo: "VENTAS_MENSUALES", "RENDIMIENTO"
    
    private String descripcion;
    
    private LocalDateTime fechaGeneracion;
}