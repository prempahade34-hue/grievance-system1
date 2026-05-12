package com.grievance.system.service;

import com.grievance.system.model.Complaint;
import com.grievance.system.repository.ComplaintRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ComplaintService {

    @Autowired
    private ComplaintRepository complaintRepository;

    public Complaint addComplaint(
            Complaint complaint
    ){

        return complaintRepository.save(
                complaint
        );
    }

    public List<Complaint> getAllComplaints(){

        return complaintRepository.findAll();
    }

    public Complaint getComplaintByToken(
            String token
    ){

        return complaintRepository
                .findById(token)
                .orElse(null);
    }

    public Complaint updateStatus(
            String token,
            String status
    ){

        Complaint complaint =
                getComplaintByToken(token);

        if(complaint != null){

            complaint.setStatus(status);

            return complaintRepository
                    .save(complaint);
        }

        return null;
    }
}