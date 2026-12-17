package com.example.livraison.dto.request;
// Paramètres nécessaires aux actions de livraison.

import java.time.*;
import java.math.*;
import java.util.*;
import jakarta.validation.constraints.*;

public record ActionRequest(
        @Size(max = 50) String status, @Positive Long teamId, @PositiveOrZero Integer quantity,
        @PositiveOrZero Integer homeScore, @PositiveOrZero Integer awayScore,
        @Size(max = 200) String responsible, @Size(max = 2000) String comment,
        @Size(max = 200) String recipient, @Size(max = 100) String confirmationCode,
        LocalDateTime at, LocalDateTime plannedEnd, @Positive Long stayId, @Positive Long delivererId) {
    public static ActionRequest empty() {
        return new ActionRequest(null, null, null, null, null, null, null, null, null, null, null, null, null);
    }

    public ActionRequest(String status, Long teamId, Integer quantity, Integer homeScore, Integer awayScore,
            String responsible, String comment, String recipient, String confirmationCode, LocalDateTime at,
            LocalDateTime plannedEnd, Long stayId) {
        this(status, teamId, quantity, homeScore, awayScore, responsible, comment, recipient, confirmationCode, at,
                plannedEnd, stayId, null);
    }
}
