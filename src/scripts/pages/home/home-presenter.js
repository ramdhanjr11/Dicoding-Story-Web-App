import { getLoginSession } from "../../data/local";
import {
  getPushSubscription,
  isCurrentPushSubscriptionAvailable,
  requestNotificationPermission,
  sleep,
  subscribeToPushManager,
  unsubscribeFromPushManager,
} from "../../utils";
import {
  showErrorAlert,
  showInfoAlert,
  showSuccessAlert,
} from "../../utils/alert";
export default class HomePresenter {
  #model = null;
  #view = null;
  #dbModel = null;

  constructor({ model, view, dbModel }) {
    this.#model = model;
    this.#view = view;
    this.#dbModel = dbModel;
  }

  async checkIfHasSession() {
    const session = getLoginSession();

    if (!session) {
      this.#view.hideButtons();
    } else {
      this.#view.showButtons();
    }
  }

  async checkSubscription() {
    const isSubscribed = await isCurrentPushSubscriptionAvailable();
    this.#view.toggleSubscriptionButtons({ showSubscription: !isSubscribed });
  }

  async checkFavorite(story) {
    const result = await this.#dbModel.getStory(story.id);
    this.#view.showStoryPopup({ story, isSaved: !!result });
  }

  async showStories() {
    this.#view.showLoading();
    await sleep(1000);

    try {
      const stories = await this.#model.getStories();
      this.#view.renderStories(stories.listStory);
    } catch (error) {
      showErrorAlert(error.message);
    } finally {
      this.#view.hideLoading();
    }
  }

  async putStory(story) {
    try {
      await this.#dbModel.putStory(story);
      showSuccessAlert("Story berhasil disimpan ke favorite");
    } catch (error) {
      showErrorAlert(error.message);
    }
  }

  async deleteStory(id) {
    try {
      await this.#dbModel.deleteStory(id);
      showSuccessAlert("Story berhasil dihapus dari favorite");
    } catch (error) {
      showErrorAlert(error.message);
    }
  }

  async subscribe() {
    const isGranted = await requestNotificationPermission();

    if (!isGranted) {
      showInfoAlert("Izin notification ditolak.");
      return;
    }

    try {
      const pushSubs = await subscribeToPushManager();
      const { endpoint, keys } = pushSubs.toJSON();
      const response = await this.#model.subscribePushNotification({
        endpoint,
        keys,
      });

      if (!response.ok) {
        throw new Error(response.message);
      }

      this.#view.toggleSubscriptionButtons({ showSubscription: false });
      showSuccessAlert("Anda berhasil berlangganan");
    } catch (error) {
      showErrorAlert(error.message);
      this.unsubscribe();
    }
  }

  async unsubscribe() {
    try {
      if (!(await isCurrentPushSubscriptionAvailable())) {
        throw new Error("Anda belum berlangganan");
      }

      const pushSubs = await getPushSubscription();
      const { endpoint, keys } = pushSubs.toJSON();
      const response = await this.#model.unsubscribePushNotification({
        endpoint,
      });

      if (!response.ok) {
        throw new Error(response.message);
      }

      await unsubscribeFromPushManager();

      this.#view.toggleSubscriptionButtons({ showSubscription: true });
      showSuccessAlert("Anda berhasil berhenti berlangganan");
    } catch (error) {
      console.log(error);
      showErrorAlert(error.message);
    }
  }
}
