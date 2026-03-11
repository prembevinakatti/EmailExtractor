const cron = require("node-cron");

const { fetchBookingsFromGmail } = require("../services/gamil.service");

let savedToken = null;

// store token after login
function setToken(token) {
  savedToken = token;
}

cron.schedule("*/30 * * * * *", async () => {
  try {
    if (!savedToken) return;

    console.log("Running scheduled email fetch...");

    await fetchBookingsFromGmail(savedToken);
  } catch (error) {
    console.error("Cron Error:", error);
  }
});

module.exports = { setToken };
