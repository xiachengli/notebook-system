package com.notebook.repository;

import com.notebook.entity.Tag;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.Set;

@Repository
public interface TagRepository extends JpaRepository<Tag, Long> {

    Optional<Tag> findByName(String name);

    List<Tag> findAllByOrderByNameAsc();

    @Query("SELECT t FROM Tag t WHERE t.name IN :names")
    Set<Tag> findByNameIn(@Param("names") List<String> names);

    @Query("SELECT COUNT(n) FROM Note n JOIN n.tags t WHERE t.id = :tagId AND n.deleted = false")
    Long countNotesByTagId(@Param("tagId") Long tagId);
}
