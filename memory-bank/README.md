# Memory Bank: ADA Message Signing dApp

## Overview

This memory bank contains comprehensive documentation for the ADA Message Signing dApp. It serves as Cline's complete reference for understanding the project context, architecture, and current state across sessions.

## File Structure

### Core Files (Required Reading)

1. **[projectbrief.md](./projectbrief.md)** - Foundation Document
   - Project overview and core requirements
   - Technology stack and constraints
   - Success criteria and scope definition
   - **Read First**: Shapes understanding of all other files

2. **[productContext.md](./productContext.md)** - Product Understanding
   - Why this project exists and problems it solves
   - User journeys and experience goals
   - Target users and success metrics
   - Competitive landscape analysis

3. **[systemPatterns.md](./systemPatterns.md)** - Technical Architecture
   - System architecture and component relationships
   - Design patterns and technical decisions
   - Critical implementation paths
   - Security patterns and considerations

4. **[techContext.md](./techContext.md)** - Technology Details
   - Complete technology stack breakdown
   - Dependencies and configuration files
   - Development setup and workflows
   - Performance and security implementation

5. **[activeContext.md](./activeContext.md)** - Current Work Focus
   - Current project status and recent changes
   - What's working and configuration status
   - Next steps and active decisions
   - Important patterns and learnings

6. **[progress.md](./progress.md)** - Status Tracking
   - Completed features and functionality
   - Current status assessment
   - What's left to build
   - Known issues and evolution of decisions

## Usage Guidelines

### For New Sessions
When starting a new session, Cline should read ALL memory bank files in this order:
1. `projectbrief.md` - Understand the foundation
2. `productContext.md` - Grasp the product vision
3. `systemPatterns.md` - Learn the architecture
4. `techContext.md` - Understand the technology
5. `activeContext.md` - Get current context
6. `progress.md` - Assess current status

### For Updates
Update memory bank files when:
- Discovering new project patterns or insights
- After implementing significant changes
- When user requests "update memory bank"
- When context needs clarification

### File Relationships
```
projectbrief.md (Foundation)
├── productContext.md (Why & How)
├── systemPatterns.md (Architecture)
└── techContext.md (Technology)
    └── activeContext.md (Current State)
        └── progress.md (Status)
```

## Project Summary

### What This Project Is
The ADA Message Signing dApp is a **production-ready** React application that enables secure message signing with Cardano wallets. It features:

- **Multi-Wallet Support**: 6 major Cardano wallets (Nami, Eternl, Flint, Typhon, GeroWallet, NuFi)
- **WalletConnect v2**: Cold wallet support via mobile connections
- **Complete UI**: Professional interface with responsive design
- **TypeScript**: Full type safety for cryptographic operations
- **Demo Version**: Standalone HTML for quick testing

### Current Status: Production Ready
- ✅ All core features implemented
- ✅ Complete component architecture
- ✅ Comprehensive error handling
- ✅ Security best practices followed
- ✅ Development infrastructure complete

### Key Technical Decisions
- **React 18 + TypeScript**: Modern, type-safe development
- **Webpack 5**: Advanced bundling and development experience
- **Multiple Cardano Libraries**: Comprehensive functionality coverage
- **CIP-30 Standard**: Universal wallet compatibility
- **WalletConnect v2**: Latest protocol for mobile integration

### Architecture Highlights
- **Component Composition**: Clean separation of concerns
- **Custom Hooks**: Encapsulated business logic
- **Props-Based Communication**: Simple, predictable data flow
- **No Private Keys**: All signing delegated to wallets
- **Minimal State**: Only necessary data stored

## Development Context

### File Organization
```
ada-sign-dapp/
├── src/
│   ├── components/     # UI components
│   ├── hooks/         # Custom React hooks
│   ├── utils/         # Utility functions
│   ├── types/         # TypeScript definitions
│   └── App.tsx        # Main application
├── memory-bank/       # This documentation
├── demo.html         # Standalone demo
└── package.json      # Dependencies
```

### Key Files to Know
- **App.tsx**: Main application orchestration
- **useCardano.ts**: Wallet logic encapsulation
- **constants.ts**: Configuration and supported wallets
- **types/index.ts**: TypeScript definitions
- **demo.html**: Complete standalone demonstration

This memory bank ensures consistent understanding and effective development across all future sessions with the ADA Message Signing dApp.
