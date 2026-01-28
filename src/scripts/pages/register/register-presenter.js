import { sleep } from "../../utils";
import { showErrorAlert, showSuccessAlert } from "../../utils/alert";

export default class RegisterPresenter {
  #model = null;
  #view = null;

  constructor({ model, view }) {
    this.#model = model;
    this.#view = view;
  }

  async register(event) {
    event.preventDefault();

    this.#view.showLoading();
    await sleep(1000);

    const name = event.target.name.value;
    const email = event.target.email.value;
    const password = event.target.password.value;

    try {
      const response = await this.#model.register(name, email, password);
      window.location.hash = "#/";
      showSuccessAlert(response.message);
    } catch (error) {
      showErrorAlert(error.message);
    } finally {
      this.#view.hideLoading();
    }
  }
}
