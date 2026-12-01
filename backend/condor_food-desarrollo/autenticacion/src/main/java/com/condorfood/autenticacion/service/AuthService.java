package com.condorfood.autenticacion.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.condorfood.autenticacion.dto.LoginRequest;
import com.condorfood.autenticacion.dto.UsuarioAuthDTO;
import com.condorfood.autenticacion.model.UsuarioAuth;
import com.condorfood.autenticacion.repository.UsuarioAuthRepository;
import com.condorfood.autenticacion.security.TokenGenerator;

@Service
public class AuthService {

    @Autowired
    private TokenGenerator tokenGenerator;

    @Autowired
    private UsuarioAuthRepository repository;

    public UsuarioAuth registrar(UsuarioAuthDTO dto) {
        UsuarioAuth usuario = new UsuarioAuth();
        usuario.setUsername(dto.getUsername());
        usuario.setPassword(dto.getPassword());
        usuario.setRol(dto.getRol());

        return repository.save(usuario);
    }

    public String login(LoginRequest request) {
        UsuarioAuth usuario = repository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        if (!usuario.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Contraseña incorrecta");
        }

        return tokenGenerator.createToken(usuario.getUsername(), usuario.getRol());
    }
}

