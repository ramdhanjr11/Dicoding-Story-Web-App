import AuthApi from "../../data/auth-api";
import LoginPresenter from "./login-presenter";

export default class LoginPage {
  async render() {
    return `
            <section class="container login">
                <form id="login-form">
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" required>
                    </div>

                    <div class="form-group">
                        <label for="password">Password</label>
                        <input type="password" id="password" name="password" required>
                    </div>

                    <button type="submit" class="login-btn">Login</button>
                </form>

                <p>Belum punya akun? <a href="#/register">Daftar disini</a></p>
            </section>

            <div class="loader-container">
                <div class="loader"></div>
            </div>
        `;
  }

  async afterRender() {
    const presenter = new LoginPresenter({
      model: new AuthApi(),
      view: this,
    });

    document
      .getElementById("login-form")
      .addEventListener("submit", (event) => presenter.login(event));

    presenter.checkIfHasSession();
  }

  showLoading() {
    document.querySelector(".loader-container").style.display = "flex";
    document.querySelector(".container.login").style.display = "none";
  }

  hideLoading() {
    document.querySelector(".loader-container").style.display = "none";
    document.querySelector(".container.login").style.display = "block";
  }

  hideButtons() {
    document.querySelectorAll(".nav-link").forEach((element) => {
      element.style.display = "none";
    });
  }

  showButtons() {
    document.querySelectorAll(".nav-link").forEach((element) => {
      element.style.display = "block";
    });
  }
}
