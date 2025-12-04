const webpush = require("web-push");

// TODO: Replace these with your actual VAPID keys from: npx web-push generate-vapid-keys
const VAPID_PUBLIC = "BPrjueeSSs51lfto089nssiJn-ZeaQ0YxCVGbhA4-9f2M_q6gy0RahdeVkFxvY1mtRtwbt0hJFAcAwm-IhACgiw";
const VAPID_PRIVATE = "A6oVgkHNR8ElYUFsKQl6uG7sBRnrgSiYWA28JGcLe7M";

webpush.setVapidDetails("mailto:test@example.com", VAPID_PUBLIC, VAPID_PRIVATE);

// TODO: Replace this with the subscription object from browser console
// After clicking "Enable Push Notification" button in the app
const subscription = {
  endpoint:
    "https://fcm.googleapis.com/fcm/send/cG1w5YdTZ70:APA91bEfsBPdxVFkrkRyo0Mm6BeNDM2u0v3G2gcfRPyb7JT4_GjnRYwM2bSNubEsrx7NcnucoA6-e91royjYSAEUGzfKZkPeK2O3ogfXkHE9eyiTD5OShMnTOUJLvulDHOkfQiAWsrjA",
  keys: {
    auth: "LhziDWwUg86-zTSNXtvtlg",
    p256dh: "BDOxeVOwkmobIxAUokIMvXdbTTQdNc742xAsMEoQTkDe933l8DAyCjoyKko-mXUeE8c9HVtWV-0XKj1oINPAL1w",
  },
};

// Send the push notification
webpush
  .sendNotification(
    subscription,
    JSON.stringify({
      title: "Hello!",
      body: "Push Notification Works 🎉",
    })
  )
  .then(() => {
    console.log("Push notification sent successfully!");
  })
  .catch((error) => {
    console.error("Error sending push notification:", error);
  });
