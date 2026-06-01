package com.employee.ems.repository;

import com.employee.ems.model.Employee;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    List<Employee> findByNameContaining(String name);

    Page<Employee> findAll(Pageable pageable);

    Page<Employee> findByDepartment(String department, Pageable pageable);

    Page<Employee> findByNameContainingAndDepartment(String name, String department, Pageable pageable);

    Page<Employee> findByNameContaining(String name, Pageable pageable);

    long countByStatus(String status);

    @Query("SELECT DISTINCT e.department FROM Employee e")
    List<String> findAllDepartments();

    @Query("SELECT e.department, COUNT(e) FROM Employee e GROUP BY e.department")
    List<Object[]> countByDepartment();

    @Query("SELECT e.salary FROM Employee e ORDER BY e.salary")
    List<Double> findAllSalaries();

    @Query("SELECT MONTH(e.joiningDate), COUNT(e) FROM Employee e WHERE YEAR(e.joiningDate) = :year GROUP BY MONTH(e.joiningDate)")
    List<Object[]> countByMonthForYear(@Param("year") int year);
}
