package com.notebook.service;

import com.notebook.dto.FolderDTO;
import com.notebook.entity.Folder;
import com.notebook.repository.FolderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FolderService {

    private final FolderRepository folderRepository;

    @Transactional(readOnly = true)
    public List<FolderDTO> getFolderTree() {
        List<Folder> rootFolders = folderRepository.findByDeletedFalseAndParentIdIsNullOrderBySortOrderAsc();
        return rootFolders.stream()
                .map(this::convertToDTOWithChildren)
                .collect(Collectors.toList());
    }

    private FolderDTO convertToDTOWithChildren(Folder folder) {
        FolderDTO dto = convertToDTO(folder);
        List<Folder> children = folderRepository.findByDeletedFalseAndParentIdOrderBySortOrderAsc(folder.getId());
        if (!children.isEmpty()) {
            dto.setChildren(children.stream()
                    .map(this::convertToDTOWithChildren)
                    .collect(Collectors.toList()));
        }
        return dto;
    }

    @Transactional(readOnly = true)
    public List<FolderDTO> getAllFolders() {
        return folderRepository.findByDeletedFalseAndParentIdIsNullOrderBySortOrderAsc()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public FolderDTO getFolderById(Long id) {
        Folder folder = folderRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new RuntimeException("文件夹不存在"));
        return convertToDTO(folder);
    }

    @Transactional
    public FolderDTO createFolder(FolderDTO dto) {
        Folder folder = new Folder();
        BeanUtils.copyProperties(dto, folder);
        folder.setDeleted(false);
        folder = folderRepository.save(folder);
        return convertToDTO(folder);
    }

    @Transactional
    public FolderDTO updateFolder(Long id, FolderDTO dto) {
        Folder folder = folderRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new RuntimeException("文件夹不存在"));
        folder.setName(dto.getName());
        folder.setParentId(dto.getParentId());
        folder.setSortOrder(dto.getSortOrder());
        folder = folderRepository.save(folder);
        return convertToDTO(folder);
    }

    @Transactional
    public void deleteFolder(Long id) {
        Folder folder = folderRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new RuntimeException("文件夹不存在"));
        folder.setDeleted(true);
        folderRepository.save(folder);
    }

    private FolderDTO convertToDTO(Folder folder) {
        FolderDTO dto = new FolderDTO();
        BeanUtils.copyProperties(folder, dto);
        dto.setNoteCount(folderRepository.countNotesByFolderId(folder.getId()));
        return dto;
    }
}
