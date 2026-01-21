import { IsString, IsNumber, IsEnum, Min, IsOptional } from 'class-validator';
import { ProductStatus } from '../entities/product.entity';
import { InputType, Field, Float, Int } from '@nestjs/graphql';

@InputType()
export class CreateProductDto {
  @IsString()
  @Field()
  name: string;

  @IsString()
  @IsOptional()
  @Field({ nullable: true })
  description?: string;

  @IsEnum(ProductStatus)
  @Field(() => ProductStatus)
  status: ProductStatus;

  @IsNumber()
  @Min(0)
  @Field(() => Float)
  price: number;

  @IsNumber()
  @Min(0)
  @Field(() => Int)
  stock: number;
}
