#  FusionAcademy - My Web Portal Project

Live Deployment Link:
Hey there! Welcome to **FusionAcademy**. This is the complete frontend project I built for my internship task. It is a super clean, high-performance Student Portal and Analytics Dashboard built from scratch using **React** and **Vite**. 

Honestly, I was so tired of using those ugly, laggy university portals we have to deal with every day, so I wanted to build something that looks super sleek, cinematic, and premium—kind of like Vercel or Linear's interface. 

---

##  What I Built (Core Features)

*   **Live Session Time-Tracker:** This is easily the absolute coolest feature I coded into the app. I created a custom micro-interval timer hook that tracks exactly how many hours, minutes, and seconds you spend actively working inside the workspace. It updates the graph live every single second! It tracks days individually (so it knows if today is Friday or Saturday), and I also added an auto-expiry reset guard that wipes the graph back to zero every Sunday at midnight so a new week can start fresh.
*   **Central Database Track Catalog:** I completely deleted all the fake hardcoded boilerplate courses from the code. Now, the catalog is 100% dynamic. You can click on "Add Custom Track" and a glassy modal popup form will slide onto the screen where you can add your own titles, custom category fields (like DevOps, Cybersecurity, or Game Dev), duration, and difficulty tiers.
*   **YouTube/Media Resource Streaming System:** Inside the creation form, attaching a media or streaming link is entirely optional. If you drop a YouTube URL inside, a professional video player dynamically embeds inside the course workspace layout with a fast redirection anchor button so you can launch the resource directly. If you leave it empty, a clean custom slate canvas placeholder takes over so the layout never breaks.
*   **Web-Speed Compression Guard:** Browser `localStorage` has a strict 5MB quota limit, and heavy images would crash it instantly. To fix this, I wrote an image optimization step using an HTML5 canvas element. Whenever you upload a high-res thumbnail, the background script downsamples and compresses it into a super lightweight Base64 string in KBs before saving, keeping the portal blazing fast.
*   **Accidental Deletion Blocker:** Deleting courses can be scary if you click by mistake, so I hooked up a protected standard prompt window. If you click the trash button, it forces an explicit alert checking window. If you don't say yes, your data doesn't get modified.
*   **Sleek Glassmorphic Palette:** I hated the idea of using cartoonish flat emojis for a professional portfolio task, so I replaced them all with modern, scaling vector SVG line-art icons that animate softly on hover. The whole layout responds perfectly to the bottom-right floating Light/Dark theme switch button too!

---

##  Tech Stack & Architecture

*   **Core Build:** React.js + Vite (for bullet-fast hot module reloading)
*   **Styling:** 100% Pure Vanilla CSS (No bloated frameworks, custom variables handle all transitions smoothly)
*   **Routing System:** React Router DOM (Nested layouts keep the main Sidebar constant while swapping sub-pages instantly)
*   **Data Persistence:** LocalStorage API arrays with structural verification loops to prevent data bleeding between different student registrations.

---

##  How to Run This on Your Machine

If you want to clone this and check it out locally, just drop these commands into your terminal folder:

1. Clone the repository:
   ```bash
   git clone https://github.com
   ```
2. Navigate into the directory:
   ```bash
   cd FusionAcademy
   ```
3. Install the dependencies (including `react-router-dom`):
   ```bash
   npm install
   ```
4. Fire up the local dev server:
   ```bash
   npm run dev
   ```

Open up the `localhost` address that pops up in your terminal, and you're good to go! Let me know if you run into any weird compiling glitches. Hope you like it! 🙌
