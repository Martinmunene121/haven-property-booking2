package com.haven.repository;

import com.haven.model.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PropertyRepository extends JpaRepository<Property, String> {
    List<Property> findByTownId(String townId);
    List<Property> findByCategory(String category);
    List<Property> findByTownIdAndCategory(String townId, String category);
}
