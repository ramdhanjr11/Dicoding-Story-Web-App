import StoryApi from "../../data/story-api";
import NewStoryPresenter from "./new-story-presenter";

export default class NewStoryPage {
  #map = null;

  async render() {
    return `
      <section class="container new-story">
        <h2>Add your story</h2>
        <form id="story-form">
          <div class="form-group">
            <div id="map-new-story"></div>
            <p>Please click on the map to get the coordinates</p>
            <div class="coordinate">
              <div class="form-group">
                <label for="lat">Latitude</label>
                <input type="text" name="lat" id="lat" disabled>
              </div>

              <div class="form-group">
                <label for="lng">Longitude</label>
                <input type="text" name="lng" id="lng" disabled>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label for="desc">Description</label>
            <textarea name="desc" id="desc" required></textarea>
          </div>

          <div class="form-group">
            <label for="photo">Photo</label>
            <input type="file" name="photo" id="photo" required>
            <p>Maximum file size 1MB</p>
          </div>

          <button type="submit" class="create-story-btn">Create story</button>
        </form>

        <div class="loader-container">
          <div class="loader"></div>
        </div>
      </section>
    `;
  }

  async afterRender() {
    console.log("After render new story is triggered");
    const presenter = new NewStoryPresenter({
      model: new StoryApi(),
      view: this,
    });

    this.#setupMap();

    document
      .getElementById("story-form")
      .addEventListener("submit", (event) => presenter.createStory(event));
  }

  #setupMap() {
    const indonesiaCoordinate = [-1.758161035853106, 113.89420297730634];
    let marker = null;

    this.#map = L.map("map-new-story").setView(indonesiaCoordinate, 4);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.#map);

    this.#map.on("click", (e) => {
      console.log({ e });
      const { lat, lng } = e.latlng;

      if (marker !== null) {
        marker.setLatLng([lat, lng]);
      } else {
        marker = L.marker([lat, lng]).addTo(this.#map);
      }

      document.getElementById("lat").value = lat;
      document.getElementById("lng").value = lng;
    });
  }

  showLoading() {
    document.querySelector(".loader-container").style.display = "flex";
    document.querySelector("#story-form").style.display = "none";
  }

  hideLoading() {
    document.querySelector(".loader-container").style.display = "none";
    document.querySelector("#story-form").style.display = "flex";
  }
}
