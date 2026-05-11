class Virtual extends Estudiante {

    constructor(
        plataforma,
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

        this.plataforma = plataforma;

        this.salon = '-';

        this.notaDefinitiva =
            this.calcularNotaDefinitiva();
    }

    calcularNotaDefinitiva() {

        return this.notaFinal + 0.3;
    }
}