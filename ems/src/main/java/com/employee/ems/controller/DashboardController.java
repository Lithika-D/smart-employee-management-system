package com.employee.ems.controller;

import com.employee.ems.service.EmployeeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:3000")
public class DashboardController {

    private final EmployeeService employeeService;

    public DashboardController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Dashboard Summary Stats
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalEmployees", employeeService.getTotalCount());
        stats.put("activeEmployees", employeeService.getActiveCount());
        stats.put("inactiveEmployees", employeeService.getInactiveCount());
        stats.put("departmentCount", employeeService.getDepartmentCount());
        return ResponseEntity.ok(stats);
    }

    // Department Distribution for Pie/Bar Chart
    @GetMapping("/department-distribution")
    public ResponseEntity<List<Map<String, Object>>> getDepartmentDistribution() {
        List<Object[]> raw = employeeService.getDepartmentDistribution();
        List<Map<String, Object>> result = new ArrayList<>();
        for (Object[] row : raw) {
            Map<String, Object> entry = new HashMap<>();
            entry.put("department", row[0]);
            entry.put("count", row[1]);
            result.add(entry);
        }
        return ResponseEntity.ok(result);
    }

    // Salary Distribution
    @GetMapping("/salary-distribution")
    public ResponseEntity<Map<String, Object>> getSalaryDistribution() {
        List<Double> salaries = employeeService.getSalaryDistribution();
        Map<String, Object> result = new HashMap<>();

        Map<String, Integer> brackets = new LinkedHashMap<>();
        brackets.put("0-30k", 0);
        brackets.put("30k-60k", 0);
        brackets.put("60k-100k", 0);
        brackets.put("100k-150k", 0);
        brackets.put("150k+", 0);

        for (Double salary : salaries) {
            if (salary < 30000) brackets.merge("0-30k", 1, Integer::sum);
            else if (salary < 60000) brackets.merge("30k-60k", 1, Integer::sum);
            else if (salary < 100000) brackets.merge("60k-100k", 1, Integer::sum);
            else if (salary < 150000) brackets.merge("100k-150k", 1, Integer::sum);
            else brackets.merge("150k+", 1, Integer::sum);
        }

        result.put("labels", new ArrayList<>(brackets.keySet()));
        result.put("data", new ArrayList<>(brackets.values()));
        return ResponseEntity.ok(result);
    }

    // Monthly Hiring Trend
    @GetMapping("/monthly-hiring")
    public ResponseEntity<Map<String, Object>> getMonthlyHiring(
            @RequestParam(defaultValue = "0") int year) {

        int targetYear = year > 0 ? year : LocalDate.now().getYear();
        List<Object[]> raw = employeeService.getMonthlyHiring(targetYear);

        String[] monthNames = {"Jan","Feb","Mar","Apr","May","Jun",
                               "Jul","Aug","Sep","Oct","Nov","Dec"};
        int[] counts = new int[12];

        for (Object[] row : raw) {
            int month = ((Number) row[0]).intValue() - 1;
            int count = ((Number) row[1]).intValue();
            if (month >= 0 && month < 12) counts[month] = count;
        }

        Map<String, Object> result = new HashMap<>();
        result.put("labels", Arrays.asList(monthNames));
        result.put("data", counts);
        result.put("year", targetYear);
        return ResponseEntity.ok(result);
    }
}