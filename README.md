# 笔记管理系统

纯本地运行的笔记管理工具，基于 Spring Boot + React + SQLite。

## 功能特性

- ✨ **本地存储** - 所有数据存储在本地 SQLite 数据库，无需联网
- 📝 **Markdown 编辑** - 支持富文本 Markdown 编辑，实时预览
- 📁 **文件夹管理** - 多级文件夹/笔记本分类，树形结构展示
- 🏷️ **标签系统** - 单篇笔记可添加多个标签，支持标签筛选
- ⭐ **星标/置顶** - 重要笔记快速标记
- 🔍 **全文搜索** - 标题+内容全文搜索，结果高亮
- 🗑️ **回收站** - 软删除机制，防止误删
- 🌙 **暗黑模式** - 支持明亮/暗黑主题切换
- 💾 **自动保存** - 编辑内容自动保存，无需手动操作

## 技术栈

### 后端
- Java 1.8
- Spring Boot 2.7
- Spring Data JPA
- SQLite
- Lombok

### 前端
- React 18
- TypeScript
- Ant Design 5
- TanStack Query (React Query)
- Zustand
- React Markdown

## 快速开始

### 环境要求
- JDK 21+
- Maven 3.8+
- Node.js 20+

### 启动步骤

```bash
# 1. 进入项目目录
cd notebook-system

# 2. 编译打包（包含前端构建）
mvn clean package -DskipTests

# 3. 运行应用
java -jar target/notebook-system-1.0.0.jar

# 4. 浏览器访问
http://localhost:8080
```

### 开发模式

```bash
# 后端（端口8080）
mvn spring-boot:run

# 前端（新终端，端口3000）
cd frontend
npm install
npm run dev
```

## 数据存储

- **数据库**: `~/.notebook/notebook.db` (SQLite)
- **附件**: `~/.notebook/data/attachments/`

## API 文档

| 接口 | 方法 | 描述 |
|------|------|------|
| `/api/notes` | GET/POST | 笔记列表/创建 |
| `/api/notes/{id}` | GET/PUT/DELETE | 笔记详情/更新/删除 |
| `/api/notes/search` | POST | 笔记搜索 |
| `/api/folders` | GET/POST | 文件夹列表/创建 |
| `/api/folders/tree` | GET | 文件夹树形结构 |
| `/api/tags` | GET/POST | 标签列表/创建 |
| `/api/files/upload` | POST | 文件上传 |

## 目录结构

```
notebook-system/
├── src/main/java/com/notebook/    # 后端代码
│   ├── controller/                # 控制器
│   ├── service/                   # 业务逻辑
│   ├── repository/                # 数据访问
│   ├── entity/                    # 实体类
│   └── dto/                       # 数据传输对象
├── src/main/resources/
│   ├── application.yml            # 配置文件
│   └── static/                    # 前端构建输出
├── frontend/                      # 前端代码
│   ├── src/
│   │   ├── components/            # 组件
│   │   ├── hooks/                 # 自定义 Hooks
│   │   ├── store/                 # 状态管理
│   │   └── types/                 # TypeScript 类型
│   └── package.json
└── pom.xml                        # Maven 配置
```




## 许可证

MIT
