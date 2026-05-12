package com.grievance.system.controller;

import org.springframework.stereotype.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home() {

        return "index";
    }

    @GetMapping("/complaint")
    public String complaint() {

        return "complaint";
    }

    @GetMapping("/tracking")
    public String tracking() {

        return "tracking";
    }

    @GetMapping("/dashboard")
    public String dashboard() {

        return "dashboard";
    }

    @GetMapping("/admin")
    public String admin() {

        return "admin";
    }

    @GetMapping("/admin-login")
    public String adminLogin() {

        return "admin-login";
    }

    @PostMapping("/admin-login")
    public String adminLoginCheck(

            @RequestParam("username") String username,

            @RequestParam("password") String password
    ){

        String adminUsername =
                "admin";

        String adminPassword =
                "admin123";

        if(
            username.trim()
                    .equals(adminUsername)

            &&

            password.trim()
                    .equals(adminPassword)
        ){

            return "redirect:/admin";
        }

        return "redirect:/admin-login";
    }
}