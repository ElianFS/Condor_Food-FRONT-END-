package com.condorfood.usuario.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.condorfood.usuario.service.UsuarioService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import com.condorfood.usuario.dto.UsuarioDTO;
import com.condorfood.usuario.model.Usuario;
import java.util.List;

@RestController
@Tag(name = "UsuarioController", description = "Controlador para gestionar usuarios y perfiles")
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*")
public class UsuarioController {

    @Autowired
    private UsuarioService service;

    // CREAR USUARIO
    @PostMapping
    @Operation(summary = "Crear un nuevo usuario", description = "Crea un nuevo usuario con los datos proporcionados")
    public Usuario crearUsuario(@RequestBody UsuarioDTO dto){
        return service.crearUsuario(dto);
    }

    // BUSCAR TODOS
    @GetMapping
    @Operation(summary = "Listar todos los usuarios", description = "Devuelve una lista de todos los usuarios registrados")
    public List<Usuario> listarUsuarios(){
        return service.listarUsuarios();
    }

    // BUSCAR POR ID
    @GetMapping("/{id}")
    @Operation(summary = "Buscar usuario por ID", description = "Devuelve un usuario específico según su ID")
    public Usuario buscarUsuario(@PathVariable Long id){
        return service.buscarUsuario(id);
    }

    // BUSCAR POR CORREO
    @GetMapping("/correo/{correo}")
    @Operation(summary = "Buscar usuario por correo", description = "Devuelve un usuario específico según su correo electrónico")
    public Usuario buscarPorCorreo(@PathVariable String correo){
        return service.buscarPorCorreo(correo);
    }

    // ACTUALIZAR
    @PutMapping("/{id}")
    @Operation(summary = "Actualizar usuario", description = "Actualiza los datos de un usuario existente según su ID")
    public Usuario actualizarUsuario(
            @PathVariable Long id,
            @RequestBody UsuarioDTO dto){

        return service.actualizarUsuario(id, dto);
    }

    // ELIMINAR USUARIO
    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar usuario", description = "Elimina un usuario específico según su ID")
    public String eliminarUsuario(@PathVariable Long id){
        return service.eliminarUsuario(id);
    }
}
