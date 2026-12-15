class WebBrowser{
    reportStep(msg: string, status: string): void;
    reportStep(msg: string, status: string, snap: boolean): void;
    reportStep(msg: string, status: string, snap?: boolean){
        console.log("Message: " + msg);
        console.log("Status: " + status);

        if (snap !== undefined) {
            console.log("Snapshot: " + snap);
        }

    }
    demonstrate(){
        this.reportStep("Login Successful", "Pass");
        this.reportStep("Account Created", "Pass", true);
    }
}
const report = new WebBrowser();
report.demonstrate();