// my-card.js — external meme-maker demo card
import { LitElement, html, css } from "https://esm.run/lit@3";

class MyCard extends LitElement {
  static properties = {
    title: { type: String },
    subtitle: { type: String },
  };

  static styles = css`
    :host {
      display: block;
    }
    .card {
      border: 1px solid #e6e6e6;
      border-radius: 16px;
      padding: 16px;
      background: #fff;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
      max-width: 600px;
      margin: 0 auto;
    }
    h3 {
      margin: 0 0 4px;
    }
    p {
      margin: 0 0 12px;
      color: #666;
    }
    meme-maker {
      display: block;
      max-width: 100%;
    }
  `;

  render() {
    // load meme-maker dynamically (works even if not installed locally)
    return html`
      <div class="card">
        <h3>${this.title ?? ""}</h3>
        <p>${this.subtitle ?? ""}</p>

        <script type="module">
          (async () => {
            try {
              await import('@haxtheweb/meme-maker/meme-maker.js');
            } catch {
              await import('https://esm.run/@haxtheweb/meme-maker/meme-maker.js');
            }
          })();
        </script>

        <meme-maker
          image-url="https://images.unsplash.com/photo-1520975922197-3d8b5564ef4b?q=80&w=1200&auto=format&fit=crop"
          top-text="when the assignment"
          bottom-text="finally deploys on vercel"
        ></meme-maker>
      </div>
    `;
  }
}

customElements.define("my-card", MyCard);
