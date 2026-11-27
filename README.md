# PulseChat

A real-time desktop chat and media-sharing application built with **React**, **Electron**, and a high-performance **Rust** WebSocket (`WSS`) backend. PulseChat combines multi-room messaging, tag-based discovery, private messaging, and synchronized collaborative playlists into a single lightweight desktop client.

---

## Features

- **Real-Time WSS Messaging:** Low-latency, encrypted communication over Secure WebSockets (`wss://`) powered by an asynchronous Rust server.
- **Public & Topic Chat Rooms:** Create, join, and moderate dedicated channels for different communities or workflows.
- **Tag-Based Filtering & Discovery:** Organize conversations and rooms using custom `#tags` for rapid filtering, search, and topic routing.
- **Direct Private Messaging (PM):** Encrypted one-on-one messaging threads with read receipts, typing indicators, and user presence statuses.
- **Synchronized Collaborative Playlists:** Queue, reorder, and stream audio/media tracks together inside any chat room or PM with real-time playback state synchronization across connected clients.
- **Native Desktop Integration:** Cross-platform support (Windows, macOS, Linux) via Electron with system tray minimization, native desktop notifications, and global media keybindings.

---

## Architecture & Tech Stack

### Desktop Client (Frontend)
- **Framework:** React 18+ with TypeScript
- **Desktop Runtime:** Electron (Main/Renderer process isolation via `contextBridge`)
- **Styling:** Tailwind CSS & Lucide Icons
- **State & Media:** Custom WebSocket client hook with automatic exponential-backoff reconnection and HTML5/Web Audio synchronization engine

### Backend Server
- **Language:** Rust (2021 Edition)
- **Async Runtime:** `tokio`
- **WebSockets & TLS:** `tokio-tungstenite` with `rustls` for native `WSS` termination
- **Serialization:** `serde` & `serde_json` for strongly typed message envelopes

---

## Project Structure

```text
pulsechat/
├── client/                  # Electron + React desktop application
│   ├── electron/            # Main process, preload scripts, IPC handlers
│   ├── src/
│   │   ├── components/      # ChatRoom, TagSidebar, PrivateMessages, PlaylistPlayer
│   │   ├── hooks/           # useWebSocket, usePlaylistSync
│   │   ├── types/           # Shared TypeScript interfaces for WSS payloads
│   │   └── App.tsx
│   └── package.json
├── server/                  # Rust WSS backend
│   ├── src/
│   │   ├── main.rs          # Server entry point & TLS listener
│   │   ├── hub.rs           # Room state, PM routing, & client broadcast hub
│   │   ├── playlist.rs      # Synchronized queue & playback timestamp state
│   │   └── protocol.rs      # JSON/Binary WebSocket message definitions
│   └── Cargo.toml
└── README.md
