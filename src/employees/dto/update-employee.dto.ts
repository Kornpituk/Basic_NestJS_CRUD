import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeDto } from './create-employee.dto';
import { InputType } from '@nestjs/graphql';

@InputType()
export class UpdateEmployeeDto extends PartialType(CreateEmployeeDto) {}
