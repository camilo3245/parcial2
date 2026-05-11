class Presencial extends Estudiante {

    constructor(
        salon,
        codigoEstudiante,
        nombres,
        apellidos,
        programa,
        notaFinal,
        modalidadPrograma
    ) {

        super(
            codigoEstudiante,
            nombres,
            apellidos,
            programa,
            notaFinal,
            modalidadPrograma
        );

        this.salon = salon;

        this.plataforma = '-';

        this.notaDefinitiva =
            this.calcularNotaDefinitiva();
    }

    calcularNotaDefinitiva() {

        return this.notaFinal + 0.5;
    }
}