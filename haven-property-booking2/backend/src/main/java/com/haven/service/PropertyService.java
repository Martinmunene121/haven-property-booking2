package com.haven.service;

import com.haven.model.Property;
import com.haven.repository.PropertyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PropertyService {

    private final PropertyRepository propertyRepository;

    public List<Property> findProperties(String townId, String category) {
        if (townId != null && !townId.isBlank() && category != null && !category.isBlank()) {
            return propertyRepository.findByTownIdAndCategory(townId, category);
        } else if (townId != null && !townId.isBlank()) {
            return propertyRepository.findByTownId(townId);
        } else if (category != null && !category.isBlank()) {
            return propertyRepository.findByCategory(category);
        }
        return propertyRepository.findAll();
    }

    public Property getPropertyById(String id) {
        return propertyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property not found with id: " + id));
    }
}
