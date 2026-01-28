import { getLoginSession, saveLoginSession } from "../../data/local";
import { sleep } from "../../utils";
import { showErrorAlert, showSuccessAlert } from "../../utils/alert";

export default class LoginPresenter {
  #model;
  #view;

  constructor({ model, view }) {
    this.#model = model;
    this.#view = view;
  }

  async login(event) {
    event.preventDefault();

    this.#view.showLoading();
    await sleep(1000);

    const email = event.target.email.value;
    const password = event.target.password.value;

    try {
      const response = await this.#model.login(email, password);

      console.log({ response });

      saveLoginSession({
        isLoggedIn: true,
        data: response.loginResult,
      });
      window.location.hash = "#/";
      showSuccessAlert(response.message);
    } catch (error) {
      showErrorAlert(error.message);
    } finally {
      this.#view.hideLoading();
    }
  }

  async checkIfHasSession() {
    const session = getLoginSession();

    if (!session) {
      this.#view.hideButtons();
    } else {
      this.#view.showButtons();
    }
  }
}
