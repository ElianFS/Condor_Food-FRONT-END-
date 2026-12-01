package com.condorfood.reportes.service;

import com.condorfood.reportes.model.Reporte;
import com.condorfood.reportes.repository.ReporteRepository;
import com.condorfood.reportes.dto.ReporteDTO;
import com.condorfood.reportes.client.PedidoClient;
import com.condorfood.reportes.client.FacturacionClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReporteService {

    @Autowired
    private ReporteRepository reporteRepository;

    @Autowired
    private PedidoClient pedidoClient;

    @Autowired
    private FacturacionClient facturacionClient;

    public Reporte crearReporte(ReporteDTO dto) {
        Reporte reporte = new Reporte();
        reporte.setTipoReporte(dto.getTipoReporte());
        reporte.setDescripcion(dto.getDescripcion());
        reporte.setFechaGeneracion(LocalDateTime.now());
        
        return reporteRepository.save(reporte);
    }

    public List<Reporte> obtenerTodos() {
        return reporteRepository.findAll();
    }

    // Ejemplo de método que consume los clientes externos
    public int obtenerCantidadPedidosTotales() {
        try {
            List<Object> pedidos = pedidoClient.obtenerTodosLosPedidos();
            return pedidos != null ? pedidos.size() : 0;
        } catch (Exception e) {
            // Si el microservicio de pedidos está apagado, retorna 0 de respaldo
            return 0;
        }
    }
}
