class APIClient{
    sendRequest(endpoint: string): void;
    sendRequest(endpoint: string, requestBody: string, requestStatus?: boolean): void;
    sendRequest(endpoint: string, requestBody?: string, requestStatus?: boolean): void {
         console.log("Message: " + endpoint);
         if (requestBody !== undefined) {
            console.log("Request Body:", requestBody);
        }

         if (requestStatus !== undefined) {
            console.log("Request Status:", requestStatus);

            if (requestStatus) {
                console.log("Request Successful");
            } else {
                console.log("Request Failed");
            }
        }
    }
    demonstrate(){
        this.sendRequest("/api/users");
        this.sendRequest("/api/login");
    
    }

}
const api = new APIClient();
api.demonstrate();