# 選課課表與課程評論系統 (Course Slot & Review)

一個專為大學生設計的排課與課程評價整合平台。使用者可以註冊／登入帳號、依年級與學期自動帶入必修課並篩選不衝堂的空堂選修、儲存個人課表，以及依教授或課程查詢與發表修課評論。

---

## 專案簡介

### 主要功能
* **帳號系統**：支援學號（8 位數字）註冊、登入與個人身分管理。
* **智慧排課表**：依年級、學期與班級載入必修課程，並自動標示不與已選課程衝突的空堂選修，支援儲存與重設課表。
* **課程與教授評論**：可依教授或課程名稱篩選評價，登入後即可發表修課心得與留言。
* **前後端合一部署**：由 Express 後端同時提供 RESTful API 與 `front/` 靜態前端頁面，免除跨網域（CORS）設定問題，並支援一鍵部署至 Render。

### 技術堆疊
* **前端**：HTML5、CSS3、Vanilla JavaScript（Fetch API、`localStorage`）
* **後端**：Node.js、Express.js、`cors`、`dotenv`
* **資料庫**：MongoDB Atlas（Mongoose ODM）
* **部署平台**：Render (Web Service)

---

## 系統架構圖

### 請求與資料流架構

```text
+-----------------------------------+
|      使用者瀏覽器 (Frontend)       |
|  front/ (HTML / CSS / Fetch API)  |
|  - login.html   (登入頁 / 預設首頁) |
|  - signup.html  (註冊頁)           |
|  - web.html     (排課表頁)         |
|  - review.html  (課程評論頁)       |
+-----------------+-----------------+
                  |
                  |  HTTP / HTTPS (同源相對路徑 /api/*)
                  v
+-----------------------------------+
|      Node.js / Express 後端       |
|            (app.js)               |
|  - express.static('front')        |
|  - /api/* -> routers/ 模組化路由   |
|  - cors / express.json()          |
+-----------------+-----------------+
                  |
                  |  Mongoose ODM (MONGO_URI)
                  v
+-----------------------------------+
|      MongoDB Atlas 雲端資料庫      |
|  - Users          (defUser.js)    |
|  - Courses        (defCourse.js)  |
|  - Reviews        (defReview.js)  |
|  - UserSchedules  (defUserSchedule)|
+-----------------------------------+
```

### 專案目錄結構

```text
project/
├── front/                      # 前端靜態頁面與樣式（由 Express 託管）
│   ├── login.html              # 登入頁（根目錄 / 預設顯示）
│   ├── signup.html             # 註冊頁
│   ├── web.html                # 課表與空堂選課頁
│   ├── review.html             # 教授／課程評論頁
│   └── style.css               # 共用樣式表
├── routers/                    # 後端 API 路由（統一掛載於 /api）
│   ├── register_login.js       # 註冊與登入 API
│   ├── courses.js              # 課程查詢與衝堂篩選 API
│   ├── course_info.js          # 單一課程資訊 API
│   ├── teacher_info.js         # 教授資訊與評論 API
│   └── timetable.js            # 個人課表建立、讀取與更新 API
├── app.js                      # 伺服器進入點
├── connectMongoDB.js           # MongoDB 連線模組
├── defCourse.js                # 課程 Schema
├── defReview.js                # 評論 Schema
├── defUser.js                  # 使用者 Schema
├── defUserSchedule.js          # 個人課表 Schema
├── importCourses115.js         # 課程資料匯入腳本
├── courses_115.json            # 115 學年度課程原始資料
├── .env                        # 本機環境變數（不推上 Git）
├── .gitignore
└── package.json
```

---

## 環境設定與啟動步驟

### 1. 前置需求
* [Node.js](https://nodejs.org/)（建議 LTS 版本）
* [MongoDB Atlas](https://www.mongodb.com/atlas) 帳號與可用的 Cluster

### 2. 安裝套件

```bash
git clone <你的 GitHub Repository 網址>
cd <專案資料夾名稱>
npm install
```

### 3. 設定環境變數 (`.env`)
在專案根目錄建立 `.env` 檔案（**請勿將 `.env` 提交至 GitHub**）：

```env
MONGO_URI=mongodb+srv://<帳號>:<密碼>@<cluster>.mongodb.net/<資料庫名稱>?retryWrites=true&w=majority
PORT=3000
```

> **提示**：請依照 `connectMongoDB.js` 實際讀取的 `process.env.*` 變數名稱對齊設定（例如若有使用 `mongo_url` 或 `db_name` 請一併填入）。

### 4. 匯入課程資料（首次建置時執行）

```bash
node importCourses115.js
```

### 5. 啟動伺服器

```bash
npm start
# 或
node app.js
```

終端機出現以下訊息即代表啟動成功：

```text
連線資料庫成功！
server running：http://localhost:3000
```

打開瀏覽器前往 `http://localhost:3000/` 即可開始使用（前端統一透過相對路徑 `/api` 呼叫後端，無需手動寫死埠號）。

### 6. 停止伺服器
在執行中的終端機按下 `Ctrl + C`。

---

## API 文件摘要

所有後端 API 皆統一掛載於 **`/api`** 前綴底下，請求與回傳格式皆為 `application/json`。

### 帳號相關 (`routers/register_login.js`)

| Method | Endpoint | 說明 | 請求參數 (Body) |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/register` | 註冊新帳號 | `{ studentId, name, password }` |
| `POST` | `/api/login` | 使用者登入 | `{ studentId, password }` |

> 若前端 `signup.html` 與後端路由名稱不一致，請統一使用 `/api/register` 或 `/api/signup`。

### 課程查詢相關 (`routers/courses.js`, `routers/course_info.js`)

| Method | Endpoint | 說明 | 查詢參數 (Query) |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/courses` | 依年級與學期取得課程清單；可選填 `className` 篩選特定班級，或 `studentId` 過濾與個人課表衝堂的課程 | `grade` (`1`–`4`, 必填)、`semester` (`1`–`2`, 必填)、`className` (`A`/`B`, 選填)、`studentId` (選填) |

**範例請求**：
```http
GET /api/courses?grade=1&semester=1
```

**回傳欄位**：`courseName`、`className`、`professor`、`schedule`（含 `day` 與 `nthClass`）、`category`。

### 個人課表相關 (`routers/timetable.js`)

| Method | Endpoint | 說明 | 參數 |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/timetable` | 查詢指定學生某學期的課表 | Query: `studentId`, `semester` (`1`–`2`) |
| `POST` | `/api/timetable` | 首次呼叫自動依年級與班級帶入必修建立課表；已存在時則覆蓋更新 `myClasses` | Body: `{ studentId, semester, grade, className, myClasses }` |

**首次建立課表範例 (Body)**：
```json
{
  "studentId": "01234567",
  "semester": 1,
  "grade": 1,
  "className": "A"
}
```

**更新課表範例 (Body)**：
```json
{
  "studentId": "01234567",
  "semester": 1,
  "myClasses": [
    {
      "courseName": "微積分",
      "credits": 3,
      "day": 1,
      "nthClass": [2, 3]
    }
  ]
}
```

### 教師與評論相關 (`routers/teacher_info.js`)
* 提供教授資訊與對應課程評論的查詢／新增介面，詳細路徑請依 `routers/teacher_info.js` 內定義為準。

---

## 部署至 Render

1. **MongoDB Atlas 白名單**：前往 **Network Access** 新增 `0.0.0.0/0`（Allow Access from Anywhere），確保 Render 伺服器可連入資料庫。
2. **確認前端 API 路徑**：確保 `front/` 底下所有 HTML 檔案的 `API` 變數皆設為相對路徑 `const API = "/api";`，避免寫死 `localhost` 或 `127.0.0.1`。
3. **建立 Web Service**：
   * 綁定包含最新程式碼的 GitHub 分支
   * **Build Command**：`npm install`
   * **Start Command**：`node app.js`
   * **Environment Variables**：填入 `MONGO_URI` 等連線所需變數（`PORT` 由 Render 自動提供，無需手動設定）
4. **安全提醒**：切勿將資料庫連線字串或密碼寫死在前端 HTML 或推上公開儲存庫；若曾誤傳，請至 MongoDB Atlas **Database Access** 立即更換密碼。