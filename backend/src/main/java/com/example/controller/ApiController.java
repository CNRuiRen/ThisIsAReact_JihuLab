package com.example.controller;

import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class ApiController {

    @GetMapping("/hello")
    public Map<String, String> hello() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Hello from Spring Boot!");
        response.put("status", "success");
        return response;
    }

    @PostMapping("/users")
    public Map<String, Object> createUser(@RequestBody Map<String, String> user) {
        // 处理用户创建逻辑
        Map<String, Object> response = new HashMap<>();
        response.put("id", 1);
        response.put("username", user.get("username"));
        response.put("email", user.get("email"));
        response.put("created", true);
        return response;
    }
}