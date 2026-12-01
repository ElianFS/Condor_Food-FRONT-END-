package com.condorfood.usuario.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.condorfood.usuario.model.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    boolean existsByCorreo(String correo);

    boolean existsByRun(String run);
    
    Optional<Usuario> findByCorreo(String correo);

    
}