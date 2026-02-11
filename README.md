
# ✂️🪨📄 Kéo Búa Bao – React Game

Game **Kéo – Búa – Bao** viết bằng **React**, có AI theo độ khó, lưu lịch sử riêng cho từng mode và **thống kê (thắng / hòa / thua / số ván) được tính trực tiếp từ history** → không bao giờ lệch số.

## 🚀 Tính năng chính

- 🎮 Chơi Kéo – Búa – Bao
- 🤖 AI theo độ khó: `easy | medium | hard`
- 📜 Lịch sử trận đấu **riêng theo từng độ khó**
- 📊 Thống kê:
  - Thắng / Hòa / Thua
  - Số ván
  - 👉 **Tự động tính từ lịch sử**
- 🗑️ Xóa lịch sử theo mode → stats & số ván tự reset
- 💾 Lưu game bằng `localStorage`
- 🔔 Thông báo kết quả bằng SweetAlert2
---
## 🗂️ Cấu trúc thư mục


src/
│── components/
│   ├── Header.jsx
│   ├── History.jsx
│   └── Controls.jsx
│
│── hooks/
│   └── useGameState.jsx
│
│── util/
│   └── ai.js
│
│── App.jsx
│── main.jsx
│── style.css


## 📦 Công nghệ sử dụng

* ⚛️ React
* 🎨 CSS
* 🔔 SweetAlert2
* 💾 localStorage

## ▶️ Cách chạy project

```bash
npm install
npm run dev
```

## 🔮 Hướng phát triển

* 📊 Biểu đồ winrate
* 🔥 Streak theo từng độ khó
* 🧠 AI học sâu hơn theo history
* 🌙 Dark mode


## 👨‍💻 Tác giả

* Minh Tuấn
* Project học React & state management



