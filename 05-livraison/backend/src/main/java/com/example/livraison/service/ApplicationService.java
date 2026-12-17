package com.example.livraison.service;

import java.time.*;
import java.math.*;
import java.util.*;
import com.example.livraison.dto.request.*;
import com.example.livraison.dto.response.*;
import org.springframework.data.domain.Pageable;
import org.springframework.ui.Model;
import jakarta.validation.Valid;

public interface ApplicationService {
    // Contrat des fonctions métier appelées par les contrôleurs.
    PageResponse<ClientResponse> listClient(String q, String status, String filter, Pageable pageable);

    ClientResponse getClient(Long id);

    ClientResponse createClient(@Valid ClientRequest request);

    ClientResponse updateClient(Long id, @Valid ClientRequest request);

    void deleteClient(Long id);

    PageResponse<DelivererResponse> listDeliverer(String q, String status, String filter, Pageable pageable);

    DelivererResponse getDeliverer(Long id);

    DelivererResponse createDeliverer(@Valid DelivererRequest request);

    DelivererResponse updateDeliverer(Long id, @Valid DelivererRequest request);

    void deleteDeliverer(Long id);

    List<DeliveryOrderResponse> delivererOrders(String username);

    DeliveryOrderResponse confirmDelivererOrder(String username, Long orderId);

    DeliveryOrderResponse refuseDelivererOrder(String username, Long orderId);

    PageResponse<DeliveryOrderResponse> listDeliveryOrder(String q, String status, String filter, Pageable pageable);

    DeliveryOrderResponse getDeliveryOrder(Long id);

    DeliveryOrderResponse createDeliveryOrder(@Valid DeliveryOrderRequest request);

    DeliveryOrderResponse updateDeliveryOrder(Long id, @Valid DeliveryOrderRequest request);

    void deleteDeliveryOrder(Long id);

    PageResponse<ParcelResponse> listParcel(String q, String status, String filter, Pageable pageable);

    ParcelResponse getParcel(Long id);

    ParcelResponse createParcel(@Valid ParcelRequest request);

    ParcelResponse updateParcel(Long id, @Valid ParcelRequest request);

    void deleteParcel(Long id);

    PageResponse<IncidentResponse> listIncident(String q, String status, String filter, Pageable pageable);

    IncidentResponse getIncident(Long id);

    IncidentResponse createIncident(@Valid IncidentRequest request);

    IncidentResponse updateIncident(Long id, @Valid IncidentRequest request);

    void deleteIncident(Long id);

    PageResponse<DeliveryProofResponse> listDeliveryProof(String q, String status, String filter, Pageable pageable);

    DeliveryProofResponse getDeliveryProof(Long id);

    DeliveryProofResponse createDeliveryProof(@Valid DeliveryProofRequest request);

    DeliveryProofResponse updateDeliveryProof(Long id, @Valid DeliveryProofRequest request);

    void deleteDeliveryProof(Long id);

    List<AuditResponse> history(String resource, Long id);

    List<SettingResponse> settings();

    void setting(@Valid SettingRequest request);

    AnalyticsResponse statistics(LocalDate from, LocalDate to, Long actorId, String zone);

    void detail(String resource, Long id, Model model);

    Object perform(String resource, Long id, String operation, @Valid ActionRequest request);
}
