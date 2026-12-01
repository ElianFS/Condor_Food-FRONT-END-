package com.condorfood.reportes.client;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Component
public class FacturacionClient {

    @Autowired
    private RestTemplate restTemplate;

    private final String URL_FACTURAS = "http://localhost:8088/facturas";

    public List<Object> obtenerTodasLasFacturas() {
        // Retorna la lista de facturas para calcular ingresos totales
        return restTemplate.getForObject(URL_FACTURAS, List.class);
    }
}