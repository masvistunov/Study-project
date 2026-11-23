package moto.example.moto.modules.motorcycle.mapper;

import moto.example.moto.modules.motorcycle.dto.MotorcycleDto;
import moto.example.moto.modules.motorcycle.entity.Motorcycle;
import org.springframework.stereotype.Component;

@Component
public class MotorcycleMapper {

    public MotorcycleDto toDto(Motorcycle entity) {
        if (entity == null) return null;

        return MotorcycleDto.builder()
                .id(entity.getId())
                .brand(entity.getBrand())
                .model(entity.getModel())
                .manufactureYear(entity.getManufactureYear())
                .category(entity.getCategory())
                .engineCapacity(entity.getEngineCapacity())
                .power(entity.getPower())
                .weight(entity.getWeight())
                .fuelConsumption(entity.getFuelConsumption())
                .difficulty(entity.getDifficulty())
                .description(entity.getDescription())
                .pros(entity.getPros())
                .cons(entity.getCons())
                .priceNew(entity.getPriceNew())
                .priceUsedAvg(entity.getPriceUsedAvg())
                .maintenanceCostYearly(entity.getMaintenanceCostYearly())
                .image(entity.getImage())
                .isPopular(entity.getIsPopular())
                .isNew(entity.getIsNew())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .fullName(entity.getFullName())
                .build();
    }

    public Motorcycle toEntity(MotorcycleDto dto) {
        if (dto == null) return null;

        return Motorcycle.builder()
                .brand(dto.getBrand())
                .model(dto.getModel())
                .manufactureYear(dto.getManufactureYear())
                .category(dto.getCategory())
                .engineCapacity(dto.getEngineCapacity())
                .power(dto.getPower())
                .weight(dto.getWeight())
                .fuelConsumption(dto.getFuelConsumption())
                .difficulty(dto.getDifficulty())
                .description(dto.getDescription())
                .pros(dto.getPros())
                .cons(dto.getCons())
                .priceNew(dto.getPriceNew())
                .priceUsedAvg(dto.getPriceUsedAvg())
                .maintenanceCostYearly(dto.getMaintenanceCostYearly())
                .image(dto.getImage())
                .isPopular(dto.getIsPopular())
                .isNew(dto.getIsNew())
                .build();
    }

    public void updateEntity(MotorcycleDto dto, Motorcycle entity) {
        if (dto == null || entity == null) return;

        entity.setBrand(dto.getBrand());
        entity.setModel(dto.getModel());
        entity.setManufactureYear(dto.getManufactureYear());
        entity.setCategory(dto.getCategory());
        entity.setEngineCapacity(dto.getEngineCapacity());
        entity.setPower(dto.getPower());
        entity.setWeight(dto.getWeight());
        entity.setFuelConsumption(dto.getFuelConsumption());
        entity.setDifficulty(dto.getDifficulty());
        entity.setDescription(dto.getDescription());
        entity.setPros(dto.getPros());
        entity.setCons(dto.getCons());
        entity.setPriceNew(dto.getPriceNew());
        entity.setPriceUsedAvg(dto.getPriceUsedAvg());
        entity.setMaintenanceCostYearly(dto.getMaintenanceCostYearly());
        entity.setImage(dto.getImage());
        entity.setIsPopular(dto.getIsPopular());
        entity.setIsNew(dto.getIsNew());
    }
}