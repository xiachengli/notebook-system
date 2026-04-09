package com.notebook.repository;

import com.notebook.entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface NoteRepository extends JpaRepository<Note, Long>, JpaSpecificationExecutor<Note> {

    @Query("SELECT n FROM Note n LEFT JOIN FETCH n.tags WHERE n.id = :id AND n.deleted = false")
    Optional<Note> findByIdWithTags(@Param("id") Long id);

    List<Note> findByDeletedFalseAndFolderIdOrderByIsPinnedDescSortOrderAscUpdatedAtDesc(Long folderId);

    List<Note> findByDeletedFalseOrderByIsPinnedDescUpdatedAtDesc();

    List<Note> findByDeletedFalseAndIsStarredTrueOrderByUpdatedAtDesc();

    List<Note> findByDeletedFalseAndIsPinnedTrueOrderBySortOrderAsc();

    List<Note> findByDeletedTrueOrderByUpdatedAtDesc();

    @Query("SELECT n FROM Note n WHERE n.deleted = false AND " +
           "(LOWER(n.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(n.content) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
           "ORDER BY n.isPinned DESC, n.updatedAt DESC")
    List<Note> searchByKeyword(@Param("keyword") String keyword);

    @Query("SELECT COUNT(n) FROM Note n WHERE n.deleted = false")
    Long countActiveNotes();

    @Query("SELECT n FROM Note n JOIN n.tags t WHERE n.deleted = false AND t.id = :tagId ORDER BY n.updatedAt DESC")
    List<Note> findByTagId(@Param("tagId") Long tagId);
}
