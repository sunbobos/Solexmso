package com.solex.domain.site.controller;

import com.solex.global.common.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SiteController {
    public record Health(String status, String application) {}

    @GetMapping("/api/health")
    public ApiResponse<Health> health() {
        return ApiResponse.ok(new Health("UP", "solex"));
    }
}
