import { CreateThirdPartyServiceDto } from '../dto/create-third-party-service.dto';
import { randomUUID } from 'crypto';

export class ThirdUtils {

    static buildPayloadCreditReport(payloadDTO: CreateThirdPartyServiceDto) {

        const dateOfBirth = payloadDTO.personalInformation.dateOfBirth;

        const dateFormatted = dateOfBirth.replace(/-/g, '');

        const id24 = randomUUID().slice(0, 24);

        return {
            "consulta": {
                "persona": {
                    "domicilios": [
                        {
                            "ciudad": payloadDTO.address.city,
                            "codPais": "",
                            "coloniaPoblacion": "",
                            "cp": payloadDTO.address.postalCode,
                            "delegacionMunicipio": "",
                            "direccion1": payloadDTO.address.street,
                            "direccion2": "",
                            "estado": payloadDTO.address.state,
                            "extension": "",
                            "fax": "",
                            "fechaResidencia": "",
                            "indicadorEspecialDomicilio": "",
                            "numeroTelefono": "",
                            "tipoDomicilio": ""
                        }
                    ],
                    "empleos": [
                        {
                            "baseSalarial": "",
                            "cargo": "",
                            "ciudad": "",
                            "claveMonedaSalario": "",
                            "codPais": "",
                            "coloniaPoblacion": "",
                            "cp": "",
                            "delegacionMunicipio": "",
                            "direccion1": "",
                            "direccion2": "",
                            "estado": "",
                            "extension": "",
                            "fax": "",
                            "fechaContratacion": "",
                            "fechaUltimoDiaEmpleo": "",
                            "nombreEmpresa": "",
                            "numeroEmpleado": "",
                            "numeroTelefono": "",
                            "salario": ""
                        }
                    ],
                    "encabezado": {
                        "clavePais": "MX",
                        "claveUnidadMonetaria": "",
                        "identificadorBuro": "",
                        "idioma": "SP",
                        "importeContrato": "",
                        "numeroReferenciaOperador": id24,
                        "productoRequerido": "016",
                        "tipoConsulta": "I",
                        "tipoContrato": "CC"
                    },
                    "nombre": {
                        "apellidoAdicional": "",
                        "apellidoMaterno": payloadDTO.personalInformation.secondLastName,
                        "apellidoPaterno": payloadDTO.personalInformation.lastName,
                        "claveImpuestosOtroPais": "",
                        "claveOtroPais": "MX",
                        "edadesDependientes": "",
                        "estadoCivil": "",
                        "fechaNacimiento": dateFormatted,
                        "nacionalidad": "MX",
                        "numeroCedulaProfesional": "",
                        "numeroDependientes": "",
                        "numeroLicenciaConducir": "",
                        "numeroRegistroElectoral": "",
                        "prefijo": "",
                        "primerNombre": payloadDTO.personalInformation.firstName,
                        "residencia": "",
                        "rfc": payloadDTO.personalInformation.rfc,
                        "segundoNombre": payloadDTO.personalInformation.middleName,
                        "sexo": "",
                        "sufijo": ""
                    }
                }
            }
        }
    }
}