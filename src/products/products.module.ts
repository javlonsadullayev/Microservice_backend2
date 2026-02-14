import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Product } from './schema/product.schema';
import { ProductsMicroserviceController } from './products.microservice';

@Module({
  imports:[MongooseModule.forFeature([{name:Product.name,schema:Product}])],
  controllers: [ProductsController,ProductsMicroserviceController],
  providers: [ProductsService],
})
export class ProductsModule {}
