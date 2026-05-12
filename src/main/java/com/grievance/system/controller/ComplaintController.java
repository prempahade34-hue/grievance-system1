package com.grievance.system.controller;

import com.grievance.system.model.Complaint;
import com.grievance.system.service.ComplaintService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController

@RequestMapping("/api/complaints")

@CrossOrigin("*")

public class ComplaintController {

    @Autowired
    private ComplaintService complaintService;

    @PostMapping
    public Complaint registerComplaint(

            @RequestBody Complaint complaint
    ){

        complaint.setToken(

                "GRV-" +

                UUID.randomUUID()
                        .toString()
                        .substring(0,5)
        );

        complaint.setStatus(
                "In Progress"
        );

        complaint.setCreatedAt(
                LocalDateTime.now()
                        .toString()
        );

        return complaintService
                .addComplaint(complaint);
    }

    @GetMapping("/{token}")

    public Complaint getComplaint(

            @PathVariable String token
    ){

        return complaintService
                .getComplaintByToken(token);
    }

    @GetMapping

    public List<Complaint> getAllComplaints(){

        return complaintService
                .getAllComplaints();
    }

    @PutMapping("/{token}")

    public Complaint updateStatus(

            @PathVariable String token,

            @RequestParam String status
    ){

        return complaintService
                .updateStatus(
                        token,
                        status
                );
    }
}