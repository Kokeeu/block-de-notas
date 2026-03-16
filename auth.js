document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('form[action="dashboard.html"]');
    const registerForm = document.querySelector('form[action="dashboard.html"]'); 



    if (document.title.includes("Registro")) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPass = document.getElementById('confirmPassword')?.value;

            // Validación básica de contraseñas
            if (confirmPass && password !== confirmPass) {
                alert("Las contraseñas no coinciden");
                return;
            }

            const users = JSON.parse(localStorage.getItem('users')) || [];


            if (users.find(u => u.email === email)) {
                alert("Este correo ya está registrado");
                return;
            }


            users.push({ name, email, password });
            localStorage.setItem('users', JSON.stringify(users));

            alert("¡Cuenta creada con éxito!");
            window.location.href = "login.html";
        });
    }


    if (document.title.includes("Login") || document.title.includes("Bienvenido")) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('correo').value;
            const password = document.getElementById('password').value;

            const users = JSON.parse(localStorage.getItem('users')) || [];

            // Buscar coincidencia
            const userFound = users.find(u => u.email === email && u.password === password);

            if (userFound) {
                // Guardar sesión activa (solo el nombre o email)
                localStorage.setItem('currentUser', JSON.stringify(userFound));
                window.location.href = "dashboard.html";
            } else {
                alert("Correo o contraseña incorrectos");
            }
        });
    }
});

if (window.location.href.includes("dashboard.html")) {
    const notesContainer = document.getElementById('notesContainer');
    const saveBtn = document.getElementById('saveNote');
    let selectedColor = 'yellow';

    // Selección de color
    document.querySelectorAll('.color-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            document.querySelector('.color-dot.active').classList.remove('active');
            dot.classList.add('active');
            selectedColor = dot.dataset.color;
        });
    });

    const renderNotes = () => {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        const allNotes = JSON.parse(localStorage.getItem('notes')) || [];
        // Filtrar notas solo del usuario actual
        const userNotes = allNotes.filter(n => n.userId === user.email);
        
        document.getElementById('noteCount').innerText = `${userNotes.length} notas guardadas`;
        notesContainer.innerHTML = '';

        userNotes.forEach((note, index) => {
            const card = document.createElement('div');
            card.className = 'col-12 col-md-6 col-lg-3';
            card.innerHTML = `
                <div class="card note-card p-4" style="background-color: var(--note-${note.color});">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h6 class="fw-bold mb-0">${note.title}</h6>
                        <i class="bi bi-trash3 text-danger" role="button" onclick="deleteNote(${index})"></i>
                    </div>
                    <p class="small text-dark mb-4">${note.content}</p>
                    <div class="mt-auto d-flex justify-content-between align-items-center">
                        <span class="color-dot shadow-sm" style="background-color: var(--note-${note.color}); width:12px; height:12px;"></span>
                        <i class="bi bi-check-circle text-muted"></i>
                    </div>
                </div>
            `;
            notesContainer.appendChild(card);
        });
    };
    const addNoteMobileBtn = document.getElementById('addNoteMobile');
    if (addNoteMobileBtn) {
        addNoteMobileBtn.addEventListener('click', () => {
            const formRow = document.querySelector('.new-note-row');
            if (formRow) {
                formRow.classList.remove('d-none');
                formRow.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    saveBtn.addEventListener('click', () => {
        const title = document.getElementById('noteTitle').value;
        const content = document.getElementById('noteContent').value;
        const user = JSON.parse(localStorage.getItem('currentUser'));

        if (!title || !content) return alert("¡Escribe algo primero!");

        const allNotes = JSON.parse(localStorage.getItem('notes')) || [];
        allNotes.push({ userId: user.email, title, content, color: selectedColor });
        localStorage.setItem('notes', JSON.stringify(allNotes));

        // Limpiar inputs
        document.getElementById('noteTitle').value = '';
        document.getElementById('noteContent').value = '';
        renderNotes();
    });

    window.deleteNote = (index) => {
        let allNotes = JSON.parse(localStorage.getItem('notes'));
        allNotes.splice(index, 1);
        localStorage.setItem('notes', JSON.stringify(allNotes));
        renderNotes();
    };

    renderNotes();
}