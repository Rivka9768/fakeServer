

class FXMLHttpRequest {
    readyState=0;
    status;
    responseText;
    onreadystatechange;
    open(_method, _url, _asynchronous) {
        this.method = _method;
        this.url = _url;
        this.async = _asynchronous;
        this.readyState = 1;
    }
    async send(dataObj) {
        this.readyState = 2;
        let response = await Network(this.url, this.method, this.async, dataObj)
        this.readyState = 3;
        this.responseText = response.data;
        this.status = response.status;
        this.readyState = 4;
        this.onreadystatechange();
    };
}