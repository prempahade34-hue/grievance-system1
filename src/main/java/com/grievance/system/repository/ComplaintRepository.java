package com.grievance.system.repository;

import com.grievance.system.model.Complaint;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplaintRepository
        extends JpaRepository<Complaint, String> {

}