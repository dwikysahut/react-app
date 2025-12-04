export async function subscribeUser() {
  try {
    const registration = await navigator.serviceWorker.ready;

    // Replace with your actual VAPID public key after generating it
    const applicationServerKey =
      "BPrjueeSSs51lfto089nssiJn-ZeaQ0YxCVGbhA4-9f2M_q6gy0RahdeVkFxvY1mtRtwbt0hJFAcAwm-IhACgiw";

    const sub = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(applicationServerKey),
    });

    console.log("Subscription:", JSON.stringify(sub));
    alert("Push notification enabled! Copy the subscription from console.");
    return sub;
  } catch (error) {
    console.error("Failed to subscribe:", error);
    alert("Failed to enable push notifications. Make sure you allow notifications.");
  }
}

// Helper function to convert VAPID key
function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}
