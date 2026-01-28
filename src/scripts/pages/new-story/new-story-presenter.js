import { sleep } from "../../utils";
import { showErrorAlert, showSuccessAlert } from "../../utils/alert";

export default class NewStoryPresenter {
  #model = null;
  #view = null;

  constructor({ model, view }) {
    this.#model = model;
    this.#view = view;
  }

  async createStory(event) {
    event.preventDefault();

    this.#view.showLoading();
    await sleep(1000);

    try {
      const desc = event.target.desc.value;
      const photo = event.target.photo.files[0];
      const lat = event.target.lat.value;
      const lng = event.target.lng.value;

      await this.#model.createStory({
        desc,
        photo,
        lat,
        lng,
      });

      showSuccessAlert("Story added successfully");
      window.location.hash = "#/";
    } catch (error) {
      showErrorAlert(error.message);
    } finally {
      this.#view.hideLoading();
    }
  }
}
