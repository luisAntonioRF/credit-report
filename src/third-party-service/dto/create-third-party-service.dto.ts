import { IsNotEmpty, IsString, ValidateNested, Matches, IsDefined, IsIn, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

/* ================= ADDRESS DTO ================= */

export class AddressDto {
    @IsString()
    @IsNotEmpty()
    street: string;

    @IsString()
    @IsNotEmpty()
    city: string;

    @IsString()
    @IsNotEmpty()
    state: string;

    @IsString()
    @IsNotEmpty()
    postalCode: string;
}

/* ================= PERSONAL INFORMATION DTO ================= */

export class PersonalInformationDto {
    @IsString()
    @IsNotEmpty()
    firstName: string;

    @IsOptional()
    @IsString()
    middleName: string;

    @IsString()
    @IsNotEmpty()
    lastName: string;

    @IsString()
    @IsNotEmpty()
    secondLastName: string;

    @IsString()
    @IsNotEmpty()
    @Matches(/^\d{2}-\d{2}-\d{4}$/, {
        message: 'dateOfBirth must be in format DD-MM-YYYY',
    })
    dateOfBirth: string;

    @IsString()
    @IsNotEmpty()
    rfc: string;
}

/* ================= MAIN DTO ================= */

export class CreateThirdPartyServiceDto {
    @ValidateNested()
    @Type(() => AddressDto)
    @IsNotEmpty()
    address: AddressDto;

    @ValidateNested()
    @Type(() => PersonalInformationDto)
    @IsNotEmpty()
    personalInformation: PersonalInformationDto;

    @IsString()
    @IsNotEmpty()
    @IsDefined()
    @IsIn(['045', '016'], {
        message: 'product must be 045 or 016',
    })
    product: string;
}
