import StoryApi from "../../data/story-api";
import { generateStoryItem } from "../../utils/template";
import { showImageAlert } from "../../utils/alert";
import Database from "../../data/database";
import FavoritePresenter from "./favorite-presenter";

export default class FavoritePage {
  #map = null;
  #storiesData = null;
  #presenter = null;

  async render() {
    return `
      <section class="container home">
         <div id="map"></div>
         
         <div class="story-container">
            <h2>Favorite</h2>
            <div id="story-list" class="story-list"></div>
          </div>

          <div class="loader-container">
              <div class="loader"></div>
          </div>
      </section>
    `;
  }

  async afterRender() {
    this.#presenter = new FavoritePresenter({
      model: new StoryApi(),
      dbModel: Database,
      view: this,
    });

    this.#setupMap();
    this.#setupStories();
    this.#setupSubscription();

    this.#presenter.checkIfHasSession();
    this.#presenter.checkSubscription();
    this.#presenter.showStories();
  }

  #setupSubscription() {
    const subsEl = document.querySelector(".subs-btn");
    const unsubsEl = document.querySelector(".unsubs-btn");

    subsEl.removeEventListener("click", this.#handleSubscribe);
    unsubsEl.removeEventListener("click", this.#handleUnsubscribe);

    subsEl.addEventListener("click", this.#handleSubscribe.bind(this));
    unsubsEl.addEventListener("click", this.#handleUnsubscribe.bind(this));
  }

  #handleSubscribe = () => {
    this.#presenter.subscribe();
  };

  #handleUnsubscribe = () => {
    this.#presenter.unsubscribe();
  };

  #setupMap() {
    const indonesiaCoordinate = [-1.758161035853106, 113.89420297730634];
    this.#map = L.map("map").setView(indonesiaCoordinate, 4);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.#map);
  }

  #setupStories() {
    const storyListEl = document.querySelector("#story-list");
    storyListEl.innerHTML = "";
  }

  renderStories(data) {
    this.#storiesData = data;
    const storyListEl = document.querySelector("#story-list");

    data.forEach((item) => {
      this.#addMarker(item);
      storyListEl.innerHTML += generateStoryItem(item);
    });

    this.#setupStoryClick();
  }

  #addMarker(item) {
    if (item.lat && item.lon) {
      const marker = L.marker([item.lat, item.lon]).addTo(this.#map);
      marker.bindTooltip(item.description);

      marker.on("click", () => {
        this.#map.flyTo([item.lat, item.lon], 15, {
          duration: 3,
        });
      });
    }
  }

  #setupStoryClick() {
    const storyListEl = document.querySelector("#story-list");

    storyListEl.addEventListener("keydown", (event) => {
      const storyItemEl = event.target.closest(".story-item");
      if (!storyItemEl) return;

      if (event.key === "Enter" || event.key === " ") {
        this.#animateScrollAndMarker(storyItemEl);
      }
    });

    storyListEl.addEventListener("click", (event) => {
      const storyItemEl = event.target.closest(".story-item");
      if (!storyItemEl) return;
      this.#animateScrollAndMarker(storyItemEl);
    });
  }

  async #animateScrollAndMarker(storyItemEl) {
    const storyId = storyItemEl.getAttribute("data-id");
    const story = this.#storiesData.find((item) => item.id === storyId);

    this.#presenter.checkFavorite(story);

    if (story.lat && story.lon) {
      this.#map.flyTo([story.lat, story.lon], 15, {
        duration: 3,
      });
    }
  }

  showStoryPopup({ story, isSaved }) {
    const confirmText = isSaved ? "Remove from favorite" : "Save to favorite";

    showImageAlert({
      title: story.name,
      text: story.description,
      imageUrl: story.photoUrl,
      confirmText: confirmText,
    }).then((result) => {
      if (result.isConfirmed) {
        if (isSaved) {
          this.#presenter.deleteStory(story.id);
          this.#setupStories();
          this.#presenter.showStories();
        }
      }
    });
  }

  showLoading() {
    document.querySelector(".loader-container").style.display = "flex";
    document.querySelector(".story-list").style.display = "none";
  }

  hideLoading() {
    document.querySelector(".loader-container").style.display = "none";
    document.querySelector(".story-list").style.display = "grid";
  }

  hideButtons() {
    document.querySelectorAll(".nav-link").forEach((element) => {
      element.style.display = "none";
    });
  }

  showButtons() {
    document.querySelectorAll(".nav-link").forEach((element) => {
      if (element.classList.contains("unsubs-btn")) return;
      element.style.display = "block";
    });
  }

  toggleSubscriptionButtons({ showSubscription }) {
    const subsEl = document.querySelector(".subs-btn");
    const unsubsEl = document.querySelector(".unsubs-btn");

    if (showSubscription) {
      subsEl.style.display = "block";
      unsubsEl.style.display = "none";
    } else {
      subsEl.style.display = "none";
      unsubsEl.style.display = "block";
    }
  }
}
