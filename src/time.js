const getHoraActual = () =>
{
    let horaActualObj = new Date()

    let horaFormateada = horaActualObj.toLocaleTimeString();

    // let horaActual = horaActualObj.getHours()
    // let minutosActuales = horaActualObj.getMinutes()
    // let segundosActuales = horaActualObj.getSeconds()
    
    // let horaFormateada = `${horaActual} : ${minutosActuales} : ${segundosActuales}`

    return horaFormateada
}

const getFechaCompleta = () =>
{
    const fechaCompletaObj = new Date();

    const diaNumero = fechaCompletaObj.getDate();
    const mes = fechaCompletaObj.toLocaleString('es-ES', { month: 'long' });
    const hora = fechaCompletaObj.toLocaleTimeString();
    const diaNombre = fechaCompletaObj.toLocaleString('es-ES', { weekday: 'long' });

    return `${diaNombre}, ${diaNumero} de ${mes} ${hora}`;
}

export {getHoraActual, getFechaCompleta};