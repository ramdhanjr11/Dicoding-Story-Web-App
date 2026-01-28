import { getLoginSession } from "./local";
import ENDPOINTS from "./api";

export default class StoryApi {
  async getStories() {
    const session = getLoginSession();
    const response = await fetch(ENDPOINTS.stories, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.data.token}`,
      },
    });
    const responseJson = await response.json();

    if (!response.ok) {
      throw new Error(responseJson.message);
    }

    return responseJson;
  }

  async createStory(data) {
    const session = getLoginSession();

    const formData = new FormData();
    formData.append("description", data.desc);
    formData.append("photo", data.photo);

    if (data.lat) {
      formData.append("lat", data.lat);
    }

    if (data.lng) {
      formData.append("lng", data.lng);
    }

    const response = await fetch(ENDPOINTS.stories, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.data.token}`,
      },
      body: formData,
    });

    const responseJson = await response.json();

    if (!response.ok) {
      throw new Error(responseJson.message);
    }

    return responseJson;
  }

  async subscribePushNotification({ endpoint, keys: { p256dh, auth } }) {
    const session = getLoginSession();
    const data = JSON.stringify({
      endpoint,
      keys: { p256dh, auth },
    });

    const fetchResponse = await fetch(ENDPOINTS.subscribe, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.data.token}`,
      },
      body: data,
    });
    const json = await fetchResponse.json();

    return {
      ...json,
      ok: fetchResponse.ok,
    };
  }

  async unsubscribePushNotification({ endpoint }) {
    const session = getLoginSession();
    const data = JSON.stringify({ endpoint });

    const fetchResponse = await fetch(ENDPOINTS.subscribe, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.data.token}`,
      },
      body: data,
    });
    const json = await fetchResponse.json();

    return {
      ...json,
      ok: fetchResponse.ok,
    };
  }
}
