package com.notebook.repository;

import com.notebook.entity.Folder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FolderRepository extends JpaRepository<Folder, Long> {

    List<Folder> findByDeletedFalseAndParentIdIsNullOrderBySortOrderAsc();

    List<Folder> findByDeletedFalseAndParentIdOrderBySortOrderAsc(Long parentId);

    Optional<Folder> findByIdAndDeletedFalse(Long id);

    @Query("SELECT COUNT(n) FROM Note n WHERE n.folder.id = ?1 AND n.deleted = false")
    Long countNotesByFolderId(Long folderId);
}
