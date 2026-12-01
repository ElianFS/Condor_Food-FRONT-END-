package com.condorfood.facturacion.service;

import com.condorfood.facturacion.model.Factura;
import com.condorfood.facturacion.repository.FacturaRepository;
import com.condorfood.facturacion.dto.FacturaDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class FacturaService {

    @Autowired
    private FacturaRepository facturaRepository;

    public Factura generarFactura(FacturaDTO facturaDTO) {
        Factura nuevaFactura = new Factura();
        nuevaFactura.setPedidoId(facturaDTO.getPedidoId());
        nuevaFactura.setMontoTotal(facturaDTO.getMontoTotal());
        nuevaFactura.setFechaEmision(LocalDateTime.now());
        nuevaFactura.setEstado("EMITIDA");
        
        return facturaRepository.save(nuevaFactura);
    }

    public List<Factura> obtenerTodas() {
        return facturaRepository.findAll();
    }
    
    public Factura obtenerPorId(Long id) {
        return facturaRepository.findById(id).orElse(null);
    }
}
