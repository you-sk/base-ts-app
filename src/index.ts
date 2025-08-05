import './styles/main.scss';

class App {
  private container: HTMLElement;

  constructor() {
    this.container = document.getElementById('app') || document.body;
    this.init();
  }

  private init(): void {
    this.render();
    this.attachEventListeners();
  }

  private render(): void {
    this.container.innerHTML = `
      <div class="app-container">
        <header class="app-header">
          <h1>TypeScript Frontend App</h1>
          <p>Modern TypeScript application with Webpack</p>
        </header>
        
        <main class="app-main">
          <section class="features">
            <h2>Features</h2>
            <ul>
              <li>TypeScript with strict mode</li>
              <li>Webpack 5 with hot module replacement</li>
              <li>SCSS support</li>
              <li>Production-ready build configuration</li>
              <li>Docker support</li>
            </ul>
          </section>
          
          <section class="demo">
            <h2>Interactive Demo</h2>
            <div class="demo-container">
              <input type="text" id="nameInput" placeholder="Enter your name" class="input-field">
              <button id="greetBtn" class="btn btn-primary">Greet Me</button>
              <div id="greeting" class="greeting-message"></div>
            </div>
          </section>
          
          <section class="counter">
            <h2>Counter Example</h2>
            <div class="counter-container">
              <button id="decrementBtn" class="btn btn-secondary">-</button>
              <span id="counterValue" class="counter-value">0</span>
              <button id="incrementBtn" class="btn btn-secondary">+</button>
            </div>
          </section>
        </main>
        
        <footer class="app-footer">
          <p>&copy; ${new Date().getFullYear()} TypeScript Frontend App</p>
        </footer>
      </div>
    `;
  }

  private attachEventListeners(): void {
    // Greeting functionality
    const greetBtn = document.getElementById('greetBtn');
    const nameInput = document.getElementById('nameInput') as HTMLInputElement;
    const greeting = document.getElementById('greeting');

    greetBtn?.addEventListener('click', () => {
      const name = nameInput.value.trim() || 'World';
      if (greeting) {
        greeting.textContent = `Hello, ${name}! Welcome to TypeScript.`;
        greeting.classList.add('show');
      }
    });

    // Counter functionality
    let counter = 0;
    const counterValue = document.getElementById('counterValue');
    const incrementBtn = document.getElementById('incrementBtn');
    const decrementBtn = document.getElementById('decrementBtn');

    const updateCounter = () => {
      if (counterValue) {
        counterValue.textContent = counter.toString();
      }
    };

    incrementBtn?.addEventListener('click', () => {
      counter++;
      updateCounter();
    });

    decrementBtn?.addEventListener('click', () => {
      counter--;
      updateCounter();
    });
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new App();
});

// Enable hot module replacement in development
declare const module: any;
if (module.hot) {
  module.hot.accept();
}