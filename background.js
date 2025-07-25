let token = null;

chrome.cookies.getAll({domain: "ticktick.com"}, (cookies) => {
    console.log("Ticktick cookies:", cookies);
    token = cookies.find(cookie => cookie.name === "t");
    console.log("Token cookie:", token);
    if (token) {
        token = token.value;
        console.log("Token found:", token);
    } else {
        console.log("No token found");
    }
});
console.log("Background script loaded");

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "getToken") {
        console.log("Received request for token");
        sendResponse({ token: token });
    }
    return true
})