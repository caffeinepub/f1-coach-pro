# F1 Coach Pro

## Current State
New project with empty Motoko backend and no frontend pages.

## Requested Changes (Diff)

### Add
- Login/Signup screen with Motoko-backed authentication
- Home Dashboard: Tip of the Day card, quick nav links, overall progress bar
- Driving Tips section: tips by category (Braking, Cornering, Acceleration), skill level badges (Beginner/Intermediate/Advanced), visual explanations, per-tip checklist
- Track Guide section: multiple F1 tracks with racing line guides, image diagrams, skill level filtering
- Practice Mode: daily challenges, completion checklist, motivational messages on completion
- Performance Tracker: lap time entry form (track name + time), line chart showing improvement over time, improvement % progress bar, motivational messages
- Settings/Profile: user name, skill level, reset progress, skill level preference
- Bottom navigation bar for main sections
- Sample seed content: tips, track guides, daily challenges

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Backend (Motoko): user registration/login, store lap times per user, store tip checklist completions, store challenge completions, store user profile (name, skill level), reset progress
2. Frontend: React + Tailwind + TypeScript, mobile-first max-width centered layout
3. Design: black (#0a0a0a) background, red (#e10600) accents, white text, bold motorsport typography
4. Pages: Auth, Dashboard, DrivingTips, TrackGuide, PracticeMode, PerformanceTracker, Settings
5. Bottom nav: Home, Tips, Tracks, Practice, Tracker
6. Charts: lap time improvement over sessions using recharts
