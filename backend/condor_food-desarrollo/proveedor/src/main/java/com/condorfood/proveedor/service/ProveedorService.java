package com.condorfood.proveedor.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.condorfood.proveedor.dto.ProveedorDTO;
import com.condorfood.proveedor.model.Proveedor;
import com.condorfood.proveedor.repository.ProveedorRepository;

@Service
public class ProveedorService {

    @Autowired
    private ProveedorRepository repository;

    public Proveedor crearProveedor(ProveedorDTO proveedorDTO) {
        Proveedor proveedor = new Proveedor();
        proveedor.setNombreEmpresa(proveedorDTO.getNombreEmpresa());
        proveedor.setRutEmpresa(proveedorDTO.getRutEmpresa());
        proveedor.setDireccion(proveedorDTO.getDireccion());
        proveedor.setTelefono(proveedorDTO.getTelefono());
        proveedor.setCorreo(proveedorDTO.getCorreo());

        return repository.save(proveedor);
    }

    public List<Proveedor> listarProveedores() {
        return repository.findAll();
    }

    public Proveedor buscarProveedor(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Proveedor actualizarProveedor(Long id, ProveedorDTO proveedorDTO) {
        Proveedor proveedorExistente = repository.findById(id).orElse(null);
        if (proveedorExistente != null) {
            proveedorExistente.setNombreEmpresa(proveedorDTO.getNombreEmpresa());
            proveedorExistente.setRutEmpresa(proveedorDTO.getRutEmpresa());
            proveedorExistente.setDireccion(proveedorDTO.getDireccion());
            proveedorExistente.setTelefono(proveedorDTO.getTelefono());
            proveedorExistente.setCorreo(proveedorDTO.getCorreo());

            return repository.save(proveedorExistente);
        }
        return null;
    }

    public void eliminarProveedor(Long id) {
        Proveedor proveedor = repository.findById(id).orElse(null);
        if(proveedor ==null){
            throw new RuntimeException("El proveedor con ID " + id + " no existe.");
        }
        repository.deleteById(id);
    }

}
