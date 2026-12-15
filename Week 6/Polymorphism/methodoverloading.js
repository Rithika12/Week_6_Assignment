var WebBrowser = /** @class */ (function () {
    function WebBrowser() {
    }
    WebBrowser.prototype.reportStep = function (msg, status, snap) {
        console.log("Message: " + msg);
        console.log("Status: " + status);
        if (snap !== undefined) {
            console.log("Snapshot: " + snap);
        }
    };
    WebBrowser.prototype.demonstrate = function () {
        this.reportStep("Login Successful", "Pass");
        this.reportStep("Account Created", "Pass", true);
    };
    return WebBrowser;
}());
var report = new WebBrowser();
report.demonstrate();
