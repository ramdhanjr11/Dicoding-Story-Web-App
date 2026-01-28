import AuthApi from "../../data/auth-api";
import RegisterPresenter from "./register-presenter";

export default class RegisterPage {
  render() {
    return `
            <section class="container register">
                <form id="register-form">
                <div class="form-group">
                    <label for="name">Name</label>
                    <input type="text" id="name" name="name" required>
                </div>

                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" required>
                </div>

                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password" required>
                </div>

                <button type="submit" class="register-btn">Register</button>
                </form>

                <p>Sudah punya akun? <a href="#/login">Login</a></p>
            </section>

            <div class="loader-container">
                <div class="loader"></div>
            </div>
        `;
  }

  afterRender() {
    const presenter = new RegisterPresenter({
      model: new AuthApi(),
      view: this,
    });

    document
      .getElementById("register-form")
      .addEventListener("submit", (event) => presenter.register(event));
  }

  showLoading() {
    document.querySelector(".loader-container").style.display = "flex";
    document.querySelector(".container.register").style.display = "none";
  }

  hideLoading() {
    document.querySelector(".loader-container").style.display = "none";
    document.querySelector(".container.register").style.display = "block";
  }
}
