package com.condorfood.pedido.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.condorfood.pedido.dto.PedidoDTO;
import com.condorfood.pedido.model.Pedido;
import com.condorfood.pedido.repository.PedidoRepository;

@Service
public class PedidoService {

    @Autowired
    private PedidoRepository pedidoRepository;

    //Crear pedido
    public Pedido crearPedido(PedidoDTO dto) {
        Pedido pedido = new Pedido();
       
        pedido.setFechaPedido(LocalDateTime.now());
       
        pedido.setTotal(dto.getTotal());
        pedido.setEstado(dto.getEstado());
        pedido.setDireccionEntrega(dto.getDireccionEntrega());
        pedido.setClienteNombre(dto.getClienteNombre());
        pedido.setClienteCorreo(dto.getClienteCorreo());
        pedido.setClienteTelefono(dto.getClienteTelefono());
        pedido.setComuna(dto.getComuna());
        pedido.setUsuarioId(dto.getUsuarioId());
        pedido.setPagoId(dto.getPagoId());
        pedido.setDeliveryId(dto.getDeliveryId());
        
        return pedidoRepository.save(pedido);
    }

    //Listar pedidos
    public List<Pedido> listarPedidos() {
        return pedidoRepository.findAll();
    }

    //Buscar pedido por ID
    public Pedido buscarPedido(Long id) {
        return pedidoRepository.findById(id).orElse(null);
    }

    //Actualizar pedido
    public Pedido actualizarPedido(Long id, PedidoDTO dto) {
        Pedido pedido = buscarPedido(id);
        if (pedido == null) 
            throw new RuntimeException("Pedido no encontrado");

    
        pedido.setTotal(dto.getTotal());
        pedido.setDireccionEntrega(dto.getDireccionEntrega());
        pedido.setClienteNombre(dto.getClienteNombre());
        pedido.setClienteCorreo(dto.getClienteCorreo());
        pedido.setClienteTelefono(dto.getClienteTelefono());
        pedido.setComuna(dto.getComuna());
        pedido.setUsuarioId(dto.getUsuarioId());
        pedido.setPagoId(dto.getPagoId());
        pedido.setDeliveryId(dto.getDeliveryId());
        pedido.setEstado(dto.getEstado());

        return pedidoRepository.save(pedido);
}

    //Eliminar pedido
    public void eliminarPedido(Long id) {
Pedido pedido = buscarPedido(id);
        if (pedido == null) 
            throw new RuntimeException("Pedido no encontrado");
        
        pedidoRepository.deleteById(id);
    }

}

    
