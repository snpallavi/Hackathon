package com.hackathon.ACKO.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // SockJS endpoint (for React frontend)
        registry.addEndpoint("/ws")
                .setAllowedOriginPatterns("*")
                .withSockJS();

        // Pure WebSocket endpoint (for Postman or other raw STOMP clients)
        registry.addEndpoint("/ws-direct")
                .setAllowedOriginPatterns("*"); // no SockJS
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        // Messages FROM server TO client
        registry.enableSimpleBroker("/topic");

        // Messages FROM client TO server
        registry.setApplicationDestinationPrefixes("/app");
    }
}
