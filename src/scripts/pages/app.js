import Swal from "sweetalert2";
import { getLoginSession, removeLoginSession } from "../data/local";
import routes from "../routes/routes";
import { getActiveRoute } from "../routes/url-parser";
import { unsubscribeFromPushManager } from "../utils";
import { showLogoutAlert } from "../utils/alert";

class App {
  #content = null;
  #drawerButton = null;
  #navigationDrawer = null;
  #logoutButton = null;
  #newStoryButton = null;

  constructor({
    navigationDrawer,
    drawerButton,
    content,
    logoutButton,
    newStoryButton,
  }) {
    this.#content = content;
    this.#drawerButton = drawerButton;
    this.#navigationDrawer = navigationDrawer;
    this.#logoutButton = logoutButton;
    this.#newStoryButton = newStoryButton;

    this.#setupDrawer();
    this.#setupLogout();
    this.#setupNewStory();
  }

  #setupLogout() {
    this.#logoutButton.addEventListener("click", () => {
      showLogoutAlert().then((result) => {
        if (result.isConfirmed) {
          removeLoginSession();
          unsubscribeFromPushManager();
          window.location.hash = "#/login";
        }
      });
    });
  }

  #setupNewStory() {
    this.#newStoryButton.addEventListener("click", () => {
      window.location.hash = "#/new-story";
    });
  }

  #setupDrawer() {
    this.#drawerButton.addEventListener("click", () => {
      this.#navigationDrawer.classList.toggle("open");
    });

    document.body.addEventListener("click", (event) => {
      if (
        !this.#navigationDrawer.contains(event.target) &&
        !this.#drawerButton.contains(event.target)
      ) {
        this.#navigationDrawer.classList.remove("open");
      }

      this.#navigationDrawer.querySelectorAll("a").forEach((link) => {
        if (link.contains(event.target)) {
          this.#navigationDrawer.classList.remove("open");
        }
      });
    });
  }
  async renderPage() {
    const loginSession = getLoginSession();
    const url = getActiveRoute();

    switch (url) {
      case "/login":
        if (loginSession) {
          window.location.hash = "#/";
          break;
        }
        this.#render(url);
        break;
      case "/register":
        if (loginSession) {
          window.location.hash = "#/";
          break;
        }
        this.#render(url);
        break;
      default:
        if (!loginSession) {
          window.location.hash = "#/login";
          return;
        }
        this.#render(url);
    }
  }

  async #render(url) {
    if (!document.startViewTransition) {
      this.#content.innerHTML = await page.render();
      await page.afterRender();

      return;
    }

    document.startViewTransition(async () => {
      const page = routes[url];
      this.#content.innerHTML = await page.render();
      await page.afterRender();
    });
  }
}

export default App;
