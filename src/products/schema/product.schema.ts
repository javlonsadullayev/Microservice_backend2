import { Prop, Schema } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";


export type ProductDoument = HydratedDocument<Product>

@Schema({
    versionKey:false
})

export class Product {
    @Prop()
    id:number

    @Prop()
    name:string

    @Prop()
    price:number

    @Prop()
    image:string

    @Prop({default:0})
    likes:number
}