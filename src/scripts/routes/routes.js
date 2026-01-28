import HomePage from "../pages/home/home-page";
import LoginPage from "../pages/login/login-page";
import RegisterPage from "../pages/register/register-page";
import NewStoryPage from "../pages/new-story/new-story-page";
import FavoritePage from "../pages/favorite/favorite-page";

const routes = {
  "/": new HomePage(),
  "/login": new LoginPage(),
  "/new-story": new NewStoryPage(),
  "/register": new RegisterPage(),
  "/favorite": new FavoritePage(),
};

export default routes;
