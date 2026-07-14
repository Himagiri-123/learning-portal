# GVCC Learning Portal - Video Player

## Objective
A React-based learning portal built for the GVCC assignment, featuring video playback, persistent bookmarking, and anti-screenshot mechanisms.

## Features Built
* **Video Player:** Plays learning content with custom restrictions (download disabled, PiP disabled, fullscreen disabled).
* **Video Bookmarking:** Users can add multiple bookmarks with optional names. Bookmarks are saved persistently using browser `localStorage`. Clicking a bookmark automatically resumes playback from that exact timestamp.
* **Screenshot & Recording Protection:** Implemented frontend-based mechanisms to discourage and deter content theft.

## Screenshot Protection - Approach & Limitations
As mentioned in the functional requirements, completely preventing screenshots on a web application is limited by browser sandboxing. Native OS tools (like Snipping Tool or OS screen recorders) cannot be fully blocked by frontend JavaScript. However, to heavily discourage this behavior, I have implemented the following protective measures:

1. **Window Focus Blur (Anti-Screen Record):** When the user attempts to open the snipping tool, switches tabs, or activates screen recording software (causing the browser to lose focus), the video is immediately hidden and replaced with a security warning overlay.
2. **Keyboard Shortcuts:** Blocked the `PrintScreen` key and clipboard actions. Also disabled `Ctrl+S` / `Ctrl+P` combinations to prevent page saving.
3. **Context Menu Restrictions:** Disabled the right-click context menu to prevent users from easily saving the media file.
4. **Media Controls Locked:** Restricted the HTML5 video player attributes (`controlsList="nodownload nofullscreen"` and `disablePictureInPicture`) to keep the video bounded within the protected UI.

*Note: 100% DRM-level protection requires backend media encryption (e.g., Widevine or FairPlay), which falls outside the scope of frontend implementation.*

## Tech Stack
* Frontend: React.js
* Storage: LocalStorage API (for persistent bookmarks)
* Styling: Inline CSS / React Styles

## Setup Instructions
1. Clone this repository to your local machine.
2. Navigate into the project directory: `cd learning-portal`
3. Install the required dependencies: `npm install`
4. Start the development server: `npm start`
5. Open `http://localhost:3000` in your browser to view the application.