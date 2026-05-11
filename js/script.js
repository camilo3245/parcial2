function mostrarFormulario() {

    document.getElementById('seccionFormulario').style.display =
        'block';

    document.getElementById('seccionFormulario')
        .scrollIntoView({ behavior: 'smooth' });
}

function ocultarFormulario() {

    document.getElementById('seccionFormulario').style.display =
        'none';
}

function mostrarCampos() {

    let modalidad =
        document.getElementById('modalidadId').value;

    let campoSalon =
        document.getElementById('campoSalon');

    let campoPlataforma =
        document.getElementById('campoPlataforma');

    if (modalidad === 'P') {

        campoSalon.classList.remove('d-none');

        campoPlataforma.classList.add('d-none');

    } else {

        campoSalon.classList.add('d-none');

        campoPlataforma.classList.remove('d-none');
    }
}