package com.notebook;

import javax.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.io.File;

@Slf4j
@SpringBootApplication
public class NotebookApplication {

    @Value("${notebook.data.path}")
    private String dataPath;

    public static void main(String[] args) {
        SpringApplication.run(NotebookApplication.class, args);
    }

    @PostConstruct
    public void init() {
        // 确保数据目录存在
        File dataDir = new File(dataPath);
        if (!dataDir.exists()) {
            dataDir.mkdirs();
            log.info("Created data directory: {}", dataDir.getAbsolutePath());
        }

        // 确保附件目录存在
        File attachmentDir = new File(dataPath, "attachments");
        if (!attachmentDir.exists()) {
            attachmentDir.mkdirs();
        }

        log.info("Notebook system started successfully!");
        log.info("Data path: {}", dataDir.getAbsolutePath());
        log.info("Access: http://localhost:8080");
    }
}
