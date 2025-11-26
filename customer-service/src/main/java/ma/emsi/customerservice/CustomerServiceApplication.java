package ma.emsi.customerservice;

import ma.emsi.customerservice.config.CustomerConfigParams;
import ma.emsi.customerservice.entities.Customer;
import ma.emsi.customerservice.repository.CustomerRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@EnableConfigurationProperties(CustomerConfigParams.class)
public class CustomerServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(CustomerServiceApplication.class, args);
	}

	@Bean
	CommandLineRunner commandLineRunner(CustomerRepository customerRepository){
		return args -> {
			customerRepository.save(Customer.builder()
					.name("Mohamed").email("med@email.com")
					.build());
			customerRepository.save(Customer.builder()
					.name("Mehdi").email("mehdi@email.com")
					.build());
			customerRepository.save(Customer.builder()
					.name("hajar").email("hajar@email.com")
					.build());
			customerRepository.findAll().forEach(c->{
				System.out.println("==================");
				System.out.println(c.getId());
				System.out.println(c.getName());
				System.out.println(c.getEmail());
				System.out.println("=======================");
			});

		};
	}

}


