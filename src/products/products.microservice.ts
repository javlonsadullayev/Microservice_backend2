import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { EventPattern } from '@nestjs/microservices';

@Controller('products')
export class ProductsMicroserviceController {
  constructor(private readonly productsService: ProductsService) {}
  @EventPattern("Hello")
  async hello(data:string){
    console.log(data)
  }

  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  findAll() {
    return this.productsService.findAll();
  }

  findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }

  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(+id, updateProductDto);
  }
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}
