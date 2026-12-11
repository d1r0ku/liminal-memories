<div align="center">

# ⋆˙⟡ liminal-box ⟡˙⋆

*a quiet interactive space to store memories inside liminal levels.*

`[ day / night cycle ]` • `[ three.js 3d boxes ]` • `[ svg dreamscapes ]` • `[ interactive diary ]`

</div>

---

### ༘⋆ about the project

**liminal-box** (*Liminal Memories*) is an experimental, nostalgic web diary built with pure HTML, CSS, SVG illustrations, and Three.js.  

It begins on a quiet, curved path lined with white fences and surreal road signs leading up to a small red-roofed house. Step inside the basement, toggle between **day** and **night** to watch the atmosphere shift, and click on the floating 3D boxes to enter different liminal worlds—each holding personal thoughts, favorite sensory memories, and quiet daydream entries.

---

### ⋆˙⟡ current worlds & levels

* **Exterior & Level 0 (The House & Basement)**
  * Interactive red-roofed house with a working **Day / Night** cycle.
  * Procedural SVG fences and liminal road signs in perspective.
  * An atmospheric basement featuring a glowing blue fluorescent room and hidden little details that change when night falls.
* **Level 37 — Poolrooms** *(Completed)*
  * **Topic:** *Favorite smells & tastes.*
  * **Entrance:** tiled walls, dark windows, a drawn `:)` on the tiles, and submerged pool steps beneath chrome handrails.
  * **Underground Lazy River:** giant red spotted mushrooms, drifting mist, and 8 interactive purple pool floats storing individual memory entries.
* **Level 974 — Playrooms** *(Coming soon)*
  * **Topic:** *Favorite animals.*
* **Frutiger Aero — Sky Atrium** *(Coming soon)*
  * **Topic:** *Favorite weird & liminal places.*
* **The End — Infinite Library** *(Coming soon)*
  * **Topic:** *Favorite complex things & rabbit holes.*

---

### ༘⋆ project structure

```text
liminal-box/
├── index.html            # main house exterior, basement SVG & procedural signs
├── style.css             # day/night palettes, animations & responsive layout
├── js/
│   ├── main.js           # three.js scene setup, camera & house transitions
│   ├── box-manager.js    # 3d floating boxes & hover/enter animations
│   ├── interactions.js   # raycasting, tooltips & level navigation
│   └── levels-data.js    # metadata & color palettes for each box
└── levels/
    └── poolrooms.html    # level 37 interactive scene & memory entries