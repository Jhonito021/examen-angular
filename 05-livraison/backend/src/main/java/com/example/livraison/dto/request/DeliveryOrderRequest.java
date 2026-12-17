package com.example.livraison.dto.request;
// Données reçues pour créer ou modifier une commande de livraison.

import java.time.*;
import java.math.*;
import java.util.*;
import jakarta.validation.constraints.*;

public record DeliveryOrderRequest(
        @NotBlank @Size(max = 2000) String number,
        @NotNull @Positive Long clientId,
        @NotBlank @Size(max = 2000) String pickupAddress,
        @NotBlank @Size(max = 2000) String deliveryAddress,
        @NotNull @Positive BigDecimal weight,
        @NotNull @Positive BigDecimal volume,
        @NotBlank @Size(max = 2000) @Pattern(regexp = "NORMALE|URGENTE|TRES_URGENTE") String priority,
        @NotNull @Positive BigDecimal distance,
        @NotNull LocalDateTime expectedAt) {

    public DeliveryOrderRequest(String number, Long clientId, String pickupAddress, String deliveryAddress,
            BigDecimal weight, BigDecimal volume, String priority, BigDecimal distance, String zone,
            LocalDateTime expectedAt) {
        this(number, clientId, pickupAddress, deliveryAddress, weight, volume, priority, distance, expectedAt);
    }
}
