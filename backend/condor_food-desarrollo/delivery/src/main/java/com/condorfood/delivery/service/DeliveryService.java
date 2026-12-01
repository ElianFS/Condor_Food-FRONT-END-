package com.condorfood.delivery.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.condorfood.delivery.dto.DeliveryDTO;
import com.condorfood.delivery.model.Delivery;
import com.condorfood.delivery.repository.DeliveryRepository;

@Service
public class DeliveryService {

    @Autowired
    private DeliveryRepository deliveryRepository;

    //Crear delivery
    public Delivery crearDelivery(DeliveryDTO dto) {
        Delivery delivery = new Delivery();

        delivery.setPatenteVehiculo(dto.getPatenteVehiculo());
        delivery.setDireccionEntrega(dto.getDireccionEntrega());
        delivery.setRepartidorNombre(dto.getRepartidorNombre());
        delivery.setPedidoId(dto.getPedidoId());
        delivery.setEstado(dto.getEstado());

        delivery.setFechaSalida(LocalDateTime.now());
        return deliveryRepository.save(delivery);
    }

    //Listar Todos los deliveries
    public List<Delivery> listarDelivery() {
        return deliveryRepository.findAll();
    }

    //Buscar delivery por ID
    public Delivery buscarDelivery(Long id) {
        return deliveryRepository.findById(id).orElse(null);
    }

   //Actualizar delivery
public Delivery actualizarDelivery(Long id, DeliveryDTO dto) {

    Delivery delivery = buscarDelivery(id);

    if (delivery == null) {
        throw new IllegalArgumentException("Delivery no encontrado : " + id);
    }

    delivery.setRepartidorNombre(dto.getRepartidorNombre());
    delivery.setPatenteVehiculo(dto.getPatenteVehiculo());
    delivery.setDireccionEntrega(dto.getDireccionEntrega());
    delivery.setEstado(dto.getEstado());
    delivery.setPedidoId(dto.getPedidoId());

    if(dto.getEstado().name().equals("ENTREGADO")){
        delivery.setFechaEntrega(LocalDateTime.now());
    }

    return deliveryRepository.save(delivery);
}
    //Eliminar delivery
    public void eliminarDelivery(Long id){

        Delivery delivery = deliveryRepository.findById(id).orElse(null);

        if(delivery == null){
            throw new RuntimeException("Delivery no encontrado");
        }

        deliveryRepository.deleteById(id);
    }
}
