package com.condorfood.notificaciones.client;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class PedidoClient {

    @Autowired
    private RestTemplate restTemplate;

    private final String URL_PEDIDO = "http://localhost:8085/pedidos/{id}";

    public Object obtenerPedidoPorId(Long id) {
        return restTemplate.getForObject(URL_PEDIDO, Object.class, id);
    }
}
