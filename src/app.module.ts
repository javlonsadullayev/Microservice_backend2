import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import {TypeOrmModule} from '@nestjs/typeorm'
import { Product } from './products/schema/product.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forRoot('mongodb://localhost/backend2')],
  controllers: [],
  providers: [],
})
export class AppModule {}
