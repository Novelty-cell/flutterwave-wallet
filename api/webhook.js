export default function handler(req, res) {
  const secretHash = "YOUR_FLUTTERWAVE_SECRET_HASH"; // From Flutterwave dashboard
  const signature = req.headers["verif-hash"];

  if (!signature || signature !== secretHash) {
    return res.status(401).send("Unauthorized");
  }

  const event = req.body;

  if (event.event === "charge.completed" && event.data.status === "successful") {
    const userId = event.data.meta.userId;  // You'll send this from your app
    const amount = event.data.amount;

    // 🔹 Replace this with Firebase/DB update later
    console.log(`✅ Wallet credited: User ${userId} with ₦${amount}`);

    return res.status(200).send("Wallet updated");
  }

  return res.status(200).send("Event ignored");
}
