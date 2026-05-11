class Estudiante {

    constructor(
        codigoEstudiante,
        nombres,
        apellidos,
        programa,
        notaFinal,
        modalidadPrograma
    ) {

        this.codigoEstudiante = codigoEstudiante;

        this.nombres = nombres;

        this.apellidos = apellidos;

        this.programa = programa;

        this.notaFinal = parseFloat(notaFinal);

        this.modalidadPrograma = modalidadPrograma;
    }

    calcularNotaDefinitiva() {

        return this.notaFinal;
    }

    static hallarPromedioGrupo(estudiantes) {

        let suma = 0;

        estudiantes.forEach(est => {

            suma += est.notaDefinitiva;
        });

        if (estudiantes.length === 0) {

            return 0;
        }

        return suma / estudiantes.length;
    }
}