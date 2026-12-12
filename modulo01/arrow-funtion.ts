// Arrow Function para validar respuesta exitosa

const isSuccess = (code: number): boolean => code >= 200 && code < 300;

console.log(`200 is success: ${isSuccess(200)}`);

// Arrow Function para clasificar codigos HTTP

const getStatusMessage = (code: number): string => {

    if (code >= 200 && code < 300) {
        return "Success";
    }

    if (code >= 400 && code < 500) {
        return "Client Error";
    }

    if (code >= 500 && code < 600) {
        return "Server Error";
    }

    return "Other Status";
};

// Ejecucion de las funciones

console.log(getStatusMessage(404));
console.log(getStatusMessage(500));
console.log(getStatusMessage(1));