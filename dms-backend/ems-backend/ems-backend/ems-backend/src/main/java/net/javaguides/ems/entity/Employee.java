package net.javaguides.ems.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "employees")
public class Employee {

     @Id
     @GeneratedValue(strategy = GenerationType.IDENTITY)
     private Long id;

     @Column(name = "disaster_name", nullable = false)
     private String disasterName;

     @Column(name = "start_date")
     private String startDate;

     @Column(name = "end_date")
     private String endDate;

     @Column(name = "death_count")
     private String deathCount;

     @Column(name = "disaster_type")
     private String disasterType;

     @Column(name = "location")
     private String location;

     @Column(name = "status")
     private String status;

     @Column(name = "description", length = 2000)
     private String description;
}
