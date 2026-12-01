package com.condorfood.autenticacion.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.condorfood.autenticacion.dto.LoginRequest;
import com.condorfood.autenticacion.model.UsuarioAuth;
import com.condorfood.autenticacion.repository.UsuarioAuthRepository;
import com.condorfood.autenticacion.security.TokenGenerator;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UsuarioAuthRepository repository;

    @Mock
    private TokenGenerator tokenGenerator;

    @InjectMocks
    private AuthService service;

    @Test
    void login_ok() {
        UsuarioAuth user = new UsuarioAuth();
        user.setUsername("test");
        user.setPassword("1234");
        user.setRol("ADMIN");

        when(repository.findByUsername("test")).thenReturn(Optional.of(user));
        when(tokenGenerator.createToken(any(), any())).thenReturn("TOKEN");

        LoginRequest req = new LoginRequest();
        req.setUsername("test");
        req.setPassword("1234");

        String token = service.login(req);

        assertEquals("TOKEN", token);
    }

    @Test
    void login_fail() {
        when(repository.findByUsername("x")).thenReturn(Optional.empty());

        LoginRequest req = new LoginRequest();
        req.setUsername("x");
        req.setPassword("1234");

        assertThrows(RuntimeException.class, () -> service.login(req));
    }
}