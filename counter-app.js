// counter-app.js
import { LitElement, html, css } from "https://esm.run/lit@3";

export class CounterApp extends LitElement {
  static properties = {
    counter: { type: Number },
    min: { type: Number },
    max: { type: Number },
  };

  constructor() {
    super();
    this.counter = 0;
    this.min = 0;
    this.max = 25;
  }

  static styles = css`
    :host {
      display: block;
      text-align: center;
      font-family: "Arial", sans-serif;
      padding: 1rem;
    }

    .number {
      font-size: 3rem;
      font-weight: bold;
      transition: color 0.3s ease;
    }

    button {
      font-size: 1.5rem;
      margin: 0.5rem;
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      background-color: #f0f0f0;
    }

    button:hover {
      background-color: #ddd;
    }

    confetti-container {
      display: block;
      height: 0;
    }
  `;

  updateColor() {
    if (this.counter >= 21) return "green";
    if (this.counter >= 18) return "purple";
    if (this.counter <= this.min || this.counter >= this.max) return "red";
    return "black";
  }

  increment() {
    if (this.counter < this.max) {
      this.counter++;
      if (this.counter === 21) this.makeItRain();
    }
  }

  decrement() {
    if (this.counter > this.min) {
      this.counter--;
    }
  }

  async makeItRain() {
    try {
      const module = await import(
        "@haxtheweb/multiple-choice/lib/confetti-container.js"
      );
      this.shadowRoot
        .querySelector("#confetti")
        ?.setAttribute("popped", "");
    } catch (e) {
      console.warn("Confetti failed to load", e);
    }
  }

  render() {
    return html`
      <div>
        <div
          class="number"
          style="color:${this.updateColor()}"
        >
          ${this.counter}
        </div>
        <div>
          <button
            @click=${this.decrement}
            ?disabled=${this.counter === this.min}
          >
            -
          </button>
          <button
            @click=${this.increment}
            ?disabled=${this.counter === this.max}
          >
            +
          </button>
        </div>
        <confetti-container id="confetti"></confetti-container>
      </div>
    `;
  }
}

customElements.define("counter-app", CounterApp);
