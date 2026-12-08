# Radio Button UI Upgrade V2 — Runnable Project

Recreation of the uploaded **“RADIO BUTTON UI UPGRADE V2 — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Radio Button UI
- White compact panel.
- Heading: “Choose Your Workspace”.
- Supporting text: “Where would you like to work today?”
- Horizontal Office, Remote and Hybrid radio choices.
- Selected option gets a purple border, background and radio dot.

### Premium Radio Button UI
- Lavender gradient panel with purple icon tile.
- Heading: “Choose Your Workspace”.
- Supporting text: “Select the best setup for your productivity”.
- Three stacked selectable cards:
  - Office — Work from your office location
  - Remote — Work from anywhere
  - Hybrid — Combine office and remote
- Animated gradient check indicator.
- Ripple animation on selection.
- Selected card gets a lavender-to-white gradient and soft purple/blue shadow.
- Selection message updates to the selected workspace.

## Functional interactions
- Basic and Premium radio groups operate independently.
- Each group allows one selected option at a time.
- Selecting another option updates its active card styling.
- Premium selection updates the live status message.
- Native radio inputs preserve keyboard selection and accessibility.

## Readable source code transcribed from the video

### HTML (visible fragment)

```html
<div class="premium-options">
  <div class="premium-option">
    <input type="radio" name="premium-workspace">
    <label for="premium-office">
      <span class="premium-indicator">
        <span class="indicator-ripple"></span>
        <span class="indicator-core">
          <i data-lucide="check"></i>
        </span>
      </span>
    </label>
  </div>
</div>
```

### CSS (legible on-screen portions)

```css
.premium-indicator {
  background: #F3F3FC;
  border: 2px solid #D6D6E5;
  transition: transform 0.5s cubic-bezier(.2, 1.5, .4, 1);
}

.premium-option input:checked + label .indicator-ripple {
  animation: radioRipple 0.75s ease-out;
}

.indicator-core {
  background: linear-gradient(135deg, #A855F7, #6547E0, #4266F5);
}

.premium-option input:checked ~ label .indicator-core {
  animation: checkPop 0.45s cubic-bezier(.2, 1.6, .4, 1) both;
}

.premium-option input:checked ~ label {
  background: linear-gradient(110deg, #F8F3FF 0%, #FFFFFF 52%, #F8F3FF 100%);
  box-shadow: 0 12px 30px rgba(101, 71, 232, .16),
    0 3px 10px rgba(66, 104, 245, .08);
}
```

The code editor is small, but these HTML class names, colors, animation names, timing values and shadow values are readable in the video. The project adapts the source structure to accessible native radio controls and completes the missing styles/behavior for a runnable demo. This is not a byte-for-byte extraction of the creator's full original source.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
radio-button-ui-upgrade-v2-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```
