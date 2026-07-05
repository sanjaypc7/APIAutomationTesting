class ProductsAPI{
    constructor(request){
        this.request=request;
    }
    async getAllProducts(){
        return await this.request.get("https://automationexercise.com/api/productsList");
    }

    async getAllbrandLists(){
        return await this.request.get('https://automationexercise.com/api/brandsList');
    }

    async postToAllProductsList(){
        return await this.request.post('https://automationexercise.com/api/productsList');
    }

    async putToAllBrandList(){
        return await this.request.put('https://automationexercise.com/api/brandsList');

    }

    async createUserAccout(userData){
        return await this.request.post(
             'https://automationexercise.com/api/createAccount',
             {
                form:userData
             }
        );
    }
}
module.exports = ProductsAPI;