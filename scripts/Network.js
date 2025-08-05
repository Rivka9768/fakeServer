async function Network(url,method,async,dataObj){
        let responseServer= server(url,method,dataObj);
        if(!async){
            await new Promise(resolve => setTimeout(resolve,750));
        }
        return responseServer;
}