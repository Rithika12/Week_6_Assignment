class Browser1{
    browserName:string
    browserVersion:number
    constructor(browserName:string,browserVersion:number){
        this.browserName=browserName
        this.browserVersion=browserVersion
    }
    openURL(){
        console.log('Opening the URL');
        
    }
    closeBrowser(){
        console.log('Closing the URL');
    }
    navigateBack(){
        console.log('Navigating to the URL');
    }

}

class ChromeBrowser extends Browser1{
    openIncognito(){
        console.log('Opening in Incognito mode');
    }
    clearCache(){
        console.log('Clearing the cache');
    }
    override openURL(){
        console.log('Opening the URL');
    }

}

class EdgeBrowser extends Browser1{
    takeSnap(){
        console.log('take a snap');
    }
    clearCookies(){
        console.log('Clearing the cookies');
    }
    override navigateBack(){
        console.log('Navigating back to URL');
    }
}

class SafariBrowser extends Browser1{
    readerMode(){
        console.log('opening in reader mode');
    }
    fullScreenMode(){
        console.log('opening in fullScreen mode');
    }
    override closeBrowser(){
        console.log('Clsoing the browser');
    }
}

const chrome = new ChromeBrowser("Chrome", 120);
console.log("Browser:", chrome.browserName);
console.log("Version:", chrome.browserVersion);

chrome.openURL();          
chrome.closeBrowser();     
chrome.navigateBack();     
chrome.openIncognito();    
chrome.clearCache();       

const edge = new EdgeBrowser("Edge", 125);
edge.openURL();            
edge.navigateBack();       
edge.takeSnap();           
edge.clearCookies();       

const safari = new SafariBrowser("Safari", 18);
safari.openURL();         
safari.closeBrowser();    
safari.navigateBack();     
safari.readerMode();       
safari.fullScreenMode();  