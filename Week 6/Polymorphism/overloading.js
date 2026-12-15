var APIClient = /** @class */ (function () {
    function APIClient() {
    }
    APIClient.prototype.sendRequest = function (endpoint, requestBody, requestStatus) {
        console.log("Message: " + endpoint);
        if (requestBody !== undefined) {
            console.log("Request Body:", requestBody);
        }
        if (requestStatus !== undefined) {
            console.log("Request Status:", requestStatus);
            if (requestStatus) {
                console.log("Request Successful");
            }
            else {
                console.log("Request Failed");
            }
        }
    };
    APIClient.prototype.demonstrate = function () {
        this.sendRequest("/api/users");
        this.sendRequest("/api/login");
    };
    return APIClient;
}());
var api = new APIClient();
api.demonstrate();
