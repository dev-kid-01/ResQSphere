package net.javaguides.ems;

import net.javaguides.ems.entity.Employee;
import net.javaguides.ems.entity.User;
import net.javaguides.ems.repository.EmployeeRepository;
import net.javaguides.ems.repository.UserRepository;
import net.javaguides.ems.service.PasswordService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.Instant;

@SpringBootApplication
public class EmsBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(EmsBackendApplication.class, args);
	}

	@Bean
	public CommandLineRunner initData(EmployeeRepository employeeRepository,
									  UserRepository userRepository,
									  PasswordService passwordService) {
		return args -> {
			// Seed default users if empty
			if (userRepository.count() == 0) {
				userRepository.save(new User(
						null,
						"Emergency Coordinator",
						"admin@resqsphere.io",
						"+1 (555) 019-2834",
						passwordService.hashPassword("Password123!"),
						"Administrator",
						Instant.now().toString()
				));

				userRepository.save(new User(
						null,
						"Sarah Jenkins",
						"responder@resqsphere.io",
						"+1 (555) 749-8821",
						passwordService.hashPassword("Password123!"),
						"Responder",
						Instant.now().toString()
				));
			}

			// Clean seed or populate disasters
			if (employeeRepository.count() == 0) {
				employeeRepository.save(new Employee(
						null,
						"Hurricane Milton",
						"2024-10-05",
						"2024-10-10",
						"35",
						"Hurricane",
						"Florida Coastline, USA",
						"Under Investigation",
						"Category 5 Atlantic hurricane that impacted Florida with destructive storm surges, destructive tornadoes, and widespread inland flooding."
				));

				employeeRepository.save(new Employee(
						null,
						"Turkey-Syria Earthquake",
						"2023-02-06",
						"2023-02-15",
						"59258",
						"Earthquake",
						"Kahramanmaraş, Turkey & Northern Syria",
						"Completed",
						"Magnitude 7.8 and 7.5 catastrophic earthquake sequence causing unprecedented destruction across southeastern Turkey and northwestern Syria."
				));

				employeeRepository.save(new Employee(
						null,
						"Mediterranean Storm Daniel",
						"2023-09-04",
						"2023-09-12",
						"11300",
						"Flood",
						"Derna, Libya & Greece",
						"Completed",
						"Deadliest Mediterranean tropical-like cyclone on record, causing catastrophic dam collapses in Derna, Libya."
				));

				employeeRepository.save(new Employee(
						null,
						"Maui Wildfire Emergency",
						"2023-08-08",
						"2023-08-11",
						"102",
						"Wildfire",
						"Lahaina, Maui, Hawaii",
						"Completed",
						"Historic wildfire driven by dry conditions and high winds that swept through Lahaina, resulting in significant loss of life and historic heritage."
				));

				employeeRepository.save(new Employee(
						null,
						"Cyclone Freddy",
						"2023-02-05",
						"2023-03-14",
						"1434",
						"Cyclone",
						"Malawi, Mozambique, Madagascar",
						"Completed",
						"Longest-lasting and highest-energy tropical cyclone in recorded history, bringing catastrophic rainfall and mudslides across southeastern Africa."
				));

				employeeRepository.save(new Employee(
						null,
						"Northeast Pacific Atmospheric River",
						"2024-01-15",
						"2024-01-22",
						"14",
						"Flood",
						"California Pacific Coastline",
						"Active",
						"Series of severe atmospheric rivers triggering historic mudslides, urban flooding, and localized power outages across coastal counties."
				));
			}
		};
	}
}
