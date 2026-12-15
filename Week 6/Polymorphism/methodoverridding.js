var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Browser1 = /** @class */ (function () {
    function Browser1(browserName, browserVersion) {
        this.browserName = browserName;
        this.browserVersion = browserVersion;
    }
    Browser1.prototype.openURL = function () {
        console.log('Opening the URL');
    };
    Browser1.prototype.closeBrowser = function () {
        console.log('Closing the URL');
    };
    Browser1.prototype.navigateBack = function () {
        console.log('Navigating to the URL');
    };
    return Browser1;
}());
var ChromeBrowser = /** @class */ (function (_super) {
    __extends(ChromeBrowser, _super);
    function ChromeBrowser() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ChromeBrowser.prototype.openIncognito = function () {
        console.log('Opening in Incognito mode');
    };
    ChromeBrowser.prototype.clearCache = function () {
        console.log('Clearing the cache');
    };
    ChromeBrowser.prototype.openURL = function () {
        console.log('Opening the URL');
    };
    return ChromeBrowser;
}(Browser1));
var EdgeBrowser = /** @class */ (function (_super) {
    __extends(EdgeBrowser, _super);
    function EdgeBrowser() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    EdgeBrowser.prototype.takeSnap = function () {
        console.log('take a snap');
    };
    EdgeBrowser.prototype.clearCookies = function () {
        console.log('Clearing the cookies');
    };
    EdgeBrowser.prototype.navigateBack = function () {
        console.log('Navigating back to URL');
    };
    return EdgeBrowser;
}(Browser1));
var SafariBrowser = /** @class */ (function (_super) {
    __extends(SafariBrowser, _super);
    function SafariBrowser() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SafariBrowser.prototype.readerMode = function () {
        console.log('opening in reader mode');
    };
    SafariBrowser.prototype.fullScreenMode = function () {
        console.log('opening in fullScreen mode');
    };
    SafariBrowser.prototype.closeBrowser = function () {
        console.log('Clsoing the browser');
    };
    return SafariBrowser;
}(Browser1));
var chrome = new ChromeBrowser("Chrome", 120);
console.log("Browser:", chrome.browserName);
console.log("Version:", chrome.browserVersion);
chrome.openURL();
chrome.closeBrowser();
chrome.navigateBack();
chrome.openIncognito();
chrome.clearCache();
var edge = new EdgeBrowser("Edge", 125);
edge.openURL();
edge.navigateBack();
edge.takeSnap();
edge.clearCookies();
var safari = new SafariBrowser("Safari", 18);
safari.openURL();
safari.closeBrowser();
safari.navigateBack();
safari.readerMode();
safari.fullScreenMode();
