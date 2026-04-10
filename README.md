# 🤖 AI Chat UI (Next.js + Tailwind CSS)

A clean, responsive AI chatbot interface built using Next.js (App Router) and Tailwind CSS.  
This project simulates a real chat experience with a mock API, smooth UI, and modern design.

---

## 🚀 Features

- 💬 Chat interface with user & bot messages
- 🎨 Clean and minimal UI (ChatGPT-inspired)
- ⚡ Real-time message updates using React state
- ⏳ Typing indicator animation
- 🔁 Mock API integration with delay
- 📱 Fully responsive (desktop + mobile)
- ✨ Message fade-in animations

---

## 🛠️ Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

---

## ▶️ How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/vaishnavisingh1220/chat-ui.git
cd chat-ui

2. install dependencies:
npm install
Run the development server:
npm run dev
Open in browser:
http://localhost:3000
🌐 Live Demo

👉 https://chat-7f5iketg2-vaishnavisingh1220s-projects.vercel.app/

🧠 How It Works
Messages are stored using React useState
Each message contains:
id
content
role (user / assistant)
timestamp
When a user sends a message:
It is instantly added to the UI
A typing indicator appears
A request is sent to /api/chat
Mock response is returned after delay
Bot message is displayed

⚠️ Challenges Faced

1. Message Alignment Issues
Problem: Messages were not aligned properly and looked messy
Solution: Used flexbox and max-width constraints for clean layout

2. Text Overflow in Chat Bubbles
Problem: Text was breaking vertically (one letter per line)
Solution: Removed w-fit and used break-words + proper width control

3. Auto-scroll Not Working
Problem: Chat did not scroll to latest message
Solution: Used useRef and scrollIntoView()

4. UI Spacing & Professional Layout
Problem: Layout looked unstructured
Solution: Centered content using max-w-3xl mx-auto and improved spacing

📌 Future Improvements

🤖 Integrate real AI (OpenAI API)
🌙 Add dark mode
💾 Save chat history (localStorage)
✨ Streaming responses (like ChatGPT)

👩‍💻 Author
Vaishnavi Singh