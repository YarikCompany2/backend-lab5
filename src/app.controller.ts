import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { ApiSecurity, ApiTags } from '@nestjs/swagger';
import { Roles, Unprotected } from 'nest-keycloak-connect';

@ApiTags('products')
@ApiSecurity('keycloak')
@Controller('products')
export class AppController {
  
  private products = [
    { id: 1, name: 'iPhone 15 Pro', price: 45000, category: 'Smartphones' },
    { id: 2, name: 'MacBook Air M3', price: 52000, category: 'Laptops' },
    { id: 3, name: 'Sony WH-1000XM5', price: 14500, category: 'Audio' },
  ];

  @Get()
  @Roles({ roles: ['ProductsApiViewer'] })
  findAll() {
    return {
      total: this.products.length,
      items: this.products,
    };
  }

  @Post()
  @Roles({ roles: ['ProductsApiWriter'] })
  create(@Body() newProduct: any) {
    const product = {
      id: this.products.length + 1,
      ...newProduct,
    };
    return {
      status: 'success',
      message: 'Product created successfully',
      data: product,
    };
  }

  @Put(':id')
  @Roles({ roles: ['ProductsApiWriter'] })
  update(@Param('id') id: string, @Body() updateData: any) {
    return {
      status: 'success',
      message: `Product with ID ${id} has been updated`,
      updatedFields: updateData,
    };
  }

  @Delete(':id')
  @Roles({ roles: ['ProductsApiWriter'] })
  remove(@Param('id') id: string) {
    return {
      status: 'success',
      message: `Product with ID ${id} has been removed from catalog`,
    };
  }

  @Get('public')
  @Unprotected()
  getPublicInfo() {
    return {
      storeName: 'TechGadget Store API',
      version: '1.0.4',
      status: 'Operational',
      message: 'Welcome to our public catalog. Login to see prices and inventory.',
    };
  }
}