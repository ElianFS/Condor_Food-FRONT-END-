package com.condorfood.pagos.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.condorfood.pagos.dto.PagoDTO;
import com.condorfood.pagos.model.EstadoPago;
import com.condorfood.pagos.model.Pago;
import com.condorfood.pagos.repository.PagoRepository;

@Service
public class PagoService {
    @Autowired
    private PagoRepository repository;

    public List<Pago> listarTodos() {
        return repository.findAll();
    }

    public Pago procesarPago(Pago pago) {
        pago.setFechaPago(LocalDateTime.now());
        pago.setEstado(EstadoPago.PAGADO);
        pago.setTransaccionId(UUID.randomUUID().toString()); 
        return repository.save(pago);
    }
    public Pago obtenerPago(Long id) {
        return repository.findById(id).orElse(null);
    }
    
    public Optional<Pago> buscarPorId(Long id) {
        return repository.findById(id);
    }

    public Pago actualizarPago(Long id, PagoDTO dto) {
        Optional<Pago> pagoExistente = repository.findById(id);
        if (pagoExistente.isPresent()) {
            Pago pago = pagoExistente.get();
            pago.setMonto(dto.getMonto());
            pago.setMetodoPago(dto.getMetodoPago());
            pago.setPedidoId(dto.getPedidoId());
            
            return repository.save(pago);
        }
        return null;
    }

    public void eliminarPago(Long id) {
        repository.deleteById(id);
    }
}
