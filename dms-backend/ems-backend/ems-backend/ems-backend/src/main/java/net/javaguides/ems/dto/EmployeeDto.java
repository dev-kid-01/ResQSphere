package net.javaguides.ems.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeDto {
    private Long id;
    private String disasterName;
    private String startDate;
    private String endDate;
    private String deathCount;
    private String disasterType;
    private String location;
    private String status;
    private String description;
}
