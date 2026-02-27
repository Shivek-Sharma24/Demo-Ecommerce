import {productsData} from '../data/dummyData'

export interface Product{
    id : number;
    name : string;
    price : number;
    category:string;
    stock : boolean | null;
    img:string
}

export interface AllProduct{
    products : Product[]
}

export const array : AllProduct = {
    products : productsData
}


// console.log(array.products)