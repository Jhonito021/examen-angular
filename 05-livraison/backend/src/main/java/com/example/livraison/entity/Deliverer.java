package com.example.livraison.entity;

import java.time.*;
import java.math.*;
import java.util.*;
import jakarta.persistence.*;

@Entity
@Table(name = "deliverer_records")
public class Deliverer {
    // Entité représentant un livreur et ses capacités de transport.
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Version
    private Long version;
    @Column(length = 2000)
    private String name;
    @Column(length = 2000)
    private String phone;
    @Column(length = 2000)
    private String vehicle;
    @Column(length = 2000)
    private String zone;
    private BigDecimal maxWeight;
    private BigDecimal maxVolume;
    private BigDecimal distanceToPickup;
    private Integer maxDeliveries;
    @Column(length = 2000)
    private String status = "DISPONIBLE";
    @Column(unique = true, length = 2000)
    private String username;
    @Column(length = 2000)
    private String password;

    public Long getId() {
        return id;
    }

    public Long getVersion() {
        return version;
    }

    public String getName() {
        return name;
    }

    public void setName(String value) {
        name = value;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String value) {
        phone = value;
    }

    public String getVehicle() {
        return vehicle;
    }

    public void setVehicle(String value) {
        vehicle = value;
    }

    public String getZone() {
        return zone;
    }

    public void setZone(String value) {
        zone = value;
    }

    public BigDecimal getMaxWeight() {
        return maxWeight;
    }

    public void setMaxWeight(BigDecimal value) {
        maxWeight = value;
    }

    public BigDecimal getMaxVolume() {
        return maxVolume;
    }

    public void setMaxVolume(BigDecimal value) {
        maxVolume = value;
    }

    public BigDecimal getDistanceToPickup() {
        return distanceToPickup;
    }

    public void setDistanceToPickup(BigDecimal value) {
        distanceToPickup = value;
    }

    public Integer getMaxDeliveries() {
        return maxDeliveries;
    }

    public void setMaxDeliveries(Integer value) {
        maxDeliveries = value;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String value) {
        status = value;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String value) {
        username = value;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String value) {
        password = value;
    }
}
