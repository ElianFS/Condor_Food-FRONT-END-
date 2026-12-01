package com.condorfood.reportes.client;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Component
public class PedidoClient {

    @Autowired
    private RestTemplate restTemplate;

    private final String URL_PEDIDOS = "http://localhost:8085/pedidos";

    public List<Object> obtenerTodosLosPedidos() {
        // Retorna la lista de todos los pedidos para calcular métricas
        return restTemplate.getForObject(URL_PEDIDOS, List.class);
    }
}
