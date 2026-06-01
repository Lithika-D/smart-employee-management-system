package com.employee.ems.service;

import com.employee.ems.model.Employee;
import com.employee.ems.repository.EmployeeRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    public Employee save(Employee employee) {
        return employeeRepository.save(employee);
    }

    public Page<Employee> getAll(int page, int size, String sort,
                                  String search, String department) {
        Pageable pageable = PageRequest.of(page, size,
                Sort.by(Sort.Direction.ASC, sort != null ? sort : "name"));

        boolean hasSearch = search != null && !search.isBlank();
        boolean hasDept = department != null && !department.isBlank() && !department.equals("All");

        if (hasSearch && hasDept) {
            return employeeRepository.findByNameContainingAndDepartment(search, department, pageable);
        } else if (hasSearch) {
            return employeeRepository.findByNameContaining(search, pageable);
        } else if (hasDept) {
            return employeeRepository.findByDepartment(department, pageable);
        }

        return employeeRepository.findAll(pageable);
    }

    public Employee getById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found: " + id));
    }

    public Employee update(Long id, Employee updated) {
        Employee employee = getById(id);
        employee.setEmployeeCode(updated.getEmployeeCode());
        employee.setName(updated.getName());
        employee.setEmail(updated.getEmail());
        employee.setPhone(updated.getPhone());
        employee.setDepartment(updated.getDepartment());
        employee.setDesignation(updated.getDesignation());
        employee.setSalary(updated.getSalary());
        employee.setStatus(updated.getStatus());
        employee.setJoiningDate(updated.getJoiningDate());
        return employeeRepository.save(employee);
    }

    public void delete(Long id) {
        employeeRepository.deleteById(id);
    }

    public List<Employee> searchByName(String name) {
        return employeeRepository.findByNameContaining(name);
    }

    public String uploadPhoto(Long id, MultipartFile file) throws IOException {
        String uploadDir = "uploads/";
        Path uploadPath = Paths.get(uploadDir);

        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path filePath = uploadPath.resolve(fileName);
        Files.copy(file.getInputStream(), filePath);

        Employee employee = getById(id);
        String photoUrl = "/uploads/" + fileName;
        employee.setPhotoUrl(photoUrl);
        employeeRepository.save(employee);

        return photoUrl;
    }

    // Dashboard stats
    public long getTotalCount() { return employeeRepository.count(); }
    public long getActiveCount() { return employeeRepository.countByStatus("Active"); }
    public long getInactiveCount() { return employeeRepository.countByStatus("Inactive"); }
    public long getDepartmentCount() { return employeeRepository.findAllDepartments().size(); }

    // Analytics
    public List<Object[]> getDepartmentDistribution() {
        return employeeRepository.countByDepartment();
    }

    public List<Double> getSalaryDistribution() {
        return employeeRepository.findAllSalaries();
    }

    public List<Object[]> getMonthlyHiring(int year) {
        return employeeRepository.countByMonthForYear(year);
    }

    public List<String> getAllDepartments() {
        return employeeRepository.findAllDepartments();
    }

    public List<Employee> getAllForExport() {
        return employeeRepository.findAll();
    }
}