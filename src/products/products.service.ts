import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schema/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private readonly productSchema:Model<Product>
  ){}

  create(createProductDto: CreateProductDto) {
    return this.productSchema.create(createProductDto);
  }

  findAll() {
    return this.productSchema.find();
  }

  findOne(id: number) {
    return this.productSchema.findById(id);
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return this.productSchema.findByIdAndUpdate(id,updateProductDto);
  }

  remove(id: number) {
    return this.productSchema.findByIdAndDelete(id);
  }
}
