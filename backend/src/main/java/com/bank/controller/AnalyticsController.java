package com.bank.controller;

import com.bank.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@PreAuthorize("hasRole('CUSTOMER')")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/cash-flow")
    public ResponseEntity<List<Map<String, Object>>> getCashFlow(Authentication authentication) {
        List<Map<String, Object>> data = analyticsService.getCashFlowAnalytics(authentication.getName());
        return ResponseEntity.ok(data);
    }
}
