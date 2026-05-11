function crearEstudiante() {

    let modalidad =
        document.getElementById('modalidadId').value;

    let estudiante;

    if (modalidad === 'P') {

        estudiante = new Presencial(

            document.getElementById('salonId').value,

            document.getElementById('codigoId').value,

            document.getElementById('nombreId').value,

            document.getElementById('apellidoId').value,

            document.getElementById('programaId').value,

            document.getElementById('notaFinalId').value,

            modalidad
        );

    } else {

        estudiante = new Virtual(

            document.getElementById('plataformaId').value,

            document.getElementById('codigoId').value,

            document.getElementById('nombreId').value,

            document.getElementById('apellidoId').value,

            document.getElementById('programaId').value,

            document.getElementById('notaFinalId').value,

            modalidad
        );
    }

    let estudiantes = JSON.parse(
        localStorage.getItem('Estudiantes')
    ) || [];

    estudiantes.push(estudiante);

    localStorage.setItem(
        'Estudiantes',
        JSON.stringify(estudiantes)
    );

    document.getElementById('formEstudiante').reset();

    mostrarEstudiantes();

    ocultarFormulario();
}

function mostrarEstudiantes() {

    let estudiantes = JSON.parse(
        localStorage.getItem('Estudiantes')
    ) || [];

    let listado =
        document.getElementById('listadoEstudiantes');

    listado.innerHTML = '';

    estudiantes.forEach((est, index) => {

        listado.innerHTML += `

            <tr class="text-center">

                <td>${index + 1}</td>

                <td>${est.codigoEstudiante}</td>

                <td>${est.nombres}</td>

                <td>${est.apellidos}</td>

                <td>${est.programa}</td>

                <td>${est.notaFinal}</td>

                <td>${est.modalidadPrograma}</td>

                <td>${est.salon}</td>

                <td>${est.plataforma}</td>

                <td>${est.notaDefinitiva.toFixed(1)}</td>

            </tr>
        `;
    });

    hallarPromedioGrupo();
}

function hallarPromedioGrupo() {

    let estudiantes = JSON.parse(
        localStorage.getItem('Estudiantes')
    ) || [];

    let promedio =
        Estudiante.hallarPromedioGrupo(estudiantes);

    document.getElementById('promedioGrupo').innerHTML =

        `Promedio Grupo: ${promedio.toFixed(2)}`;
}

mostrarEstudiantes();