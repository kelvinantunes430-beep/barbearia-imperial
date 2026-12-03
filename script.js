document.addEventListener('DOMContentLoaded', () => {
    let horarioEscolhido = '09:30';

    // ======================================================================
    // 1. MODO CLARO E MODO ESCURO
    // ======================================================================
    const htmlElement = document.documentElement;
    const themeToggleMobile = document.getElementById('themeToggle');
    const themeToggleDesktop = document.getElementById('themeToggleDesktop');
    const themeIconMobile = document.getElementById('themeIcon');
    const themeIconDesktop = document.getElementById('themeIconDesktop');

    function aplicarTema(tema) {
        htmlElement.setAttribute('data-theme', tema);
        try {
            localStorage.setItem('temaBarbearia', tema);
        } catch (err) {
            // Ignora erro caso armazenamento local esteja bloqueado
        }

        if (tema === 'light') {
            if (themeIconMobile) themeIconMobile.textContent = '☀️';
            if (themeIconDesktop) themeIconDesktop.textContent = '☀️ Modo Claro';
        } else {
            if (themeIconMobile) themeIconMobile.textContent = '🌙';
            if (themeIconDesktop) themeIconDesktop.textContent = '🌙 Modo Escuro';
        }
    }

    let temaSalvo = 'dark';
    try {
        temaSalvo = localStorage.getItem('temaBarbearia') || 'dark';
    } catch (err) {
        temaSalvo = 'dark';
    }
    aplicarTema(temaSalvo);

    function alternarTema() {
        const temaAtual = htmlElement.getAttribute('data-theme');
        aplicarTema(temaAtual === 'dark' ? 'light' : 'dark');
    }

    if (themeToggleMobile) themeToggleMobile.addEventListener('click', alternarTema);
    if (themeToggleDesktop) themeToggleDesktop.addEventListener('click', alternarTema);

    // ======================================================================
    // 2. MENU MOBILE
    // ======================================================================
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
            });
        });
    }

    // ======================================================================
    // 3. ELEMENTOS DO FORMULÁRIO E RESUMO
    // ======================================================================
    const bookingForm = document.getElementById('bookingForm');
    const nomeInput = document.getElementById('nome');
    const telefoneInput = document.getElementById('telefone');
    const servicoSelect = document.getElementById('servicoSelect');
    const barbeiroSelect = document.getElementById('barbeiroSelect');
    const dataInput = document.getElementById('dataInput');
    const dateWarning = document.getElementById('dateWarning');
    const formFeedback = document.getElementById('formFeedback');

    const resumoServico = document.getElementById('resumoServico');
    const resumoBarbeiro = document.getElementById('resumoBarbeiro');
    const resumoData = document.getElementById('resumoData');
    const resumoHorario = document.getElementById('resumoHorario');

    const appointmentsList = document.getElementById('appointmentsList');
    const clearAppointmentsBtn = document.getElementById('clearAppointmentsBtn');

    const confirmModal = document.getElementById('confirmModal');
    const modalDetails = document.getElementById('modalDetails');
    const whatsappLink = document.getElementById('whatsappLink');
    const closeModalBtn = document.getElementById('closeModalBtn');

    function formatarDataBR(isoDate) {
        if (!isoDate) return '';
        const partes = isoDate.split('-');
        if (partes.length !== 3) return isoDate;
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }

    function obterDataInicialValida() {
        const agora = new Date();
        for (let i = 0; i < 14; i++) {
            const candidata = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + i);
            if (candidata.getDay() !== 0) {
                const ano = candidata.getFullYear();
                const mes = String(candidata.getMonth() + 1).padStart(2, '0');
                const dia = String(candidata.getDate()).padStart(2, '0');
                return `${ano}-${mes}-${dia}`;
            }
        }
        return '';
    }

    const hoje = new Date();
    const minDateStr = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`;
    if (dataInput) {
        dataInput.setAttribute('min', minDateStr);
        if (!dataInput.value) {
            dataInput.value = obterDataInicialValida();
        }
    }

    function atualizarResumo() {
        if (resumoServico && servicoSelect) resumoServico.textContent = servicoSelect.value;
        if (resumoBarbeiro && barbeiroSelect) resumoBarbeiro.textContent = barbeiroSelect.value;
        if (resumoData && dataInput) {
            resumoData.textContent = dataInput.value ? formatarDataBR(dataInput.value) : 'Selecione a data';
        }
        if (resumoHorario) resumoHorario.textContent = horarioEscolhido;
    }

    // ======================================================================
    // 4. BOTÕES DE SERVIÇO, BARBEIRO, HORÁRIO E FILTRO DA GALERIA
    // ======================================================================
    document.querySelectorAll('.btn-select-service').forEach(btn => {
        btn.addEventListener('click', () => {
            const servico = btn.getAttribute('data-servico');
            if (servicoSelect && servico) {
                servicoSelect.value = servico;
                atualizarResumo();
            }
            const agendamentoSec = document.getElementById('agendamento');
            if (agendamentoSec) {
                agendamentoSec.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    document.querySelectorAll('.btn-select-barber').forEach(btn => {
        btn.addEventListener('click', () => {
            const barbeiro = btn.getAttribute('data-barbeiro');
            if (barbeiroSelect && barbeiro) {
                barbeiroSelect.value = barbeiro;
                atualizarResumo();
            }
            const agendamentoSec = document.getElementById('agendamento');
            if (agendamentoSec) {
                agendamentoSec.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    document.querySelectorAll('.time-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            horarioEscolhido = btn.getAttribute('data-hora') || btn.textContent.trim();
            atualizarResumo();
        });
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const categoria = btn.getAttribute('data-category');
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            document.querySelectorAll('.gallery-item').forEach(item => {
                const itemCat = item.getAttribute('data-category');
                item.style.display = (categoria === 'todos' || itemCat === categoria) ? 'block' : 'none';
            });
        });
    });

    // ======================================================================
    // 5. MÁSCARA DE TELEFONE E VALIDAÇÃO DE DATA
    // ======================================================================
    if (telefoneInput) {
        telefoneInput.addEventListener('input', (e) => {
            let valor = e.target.value.replace(/\D/g, '');
            if (valor.length > 11) valor = valor.slice(0, 11);

            if (valor.length > 6) {
                e.target.value = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
            } else if (valor.length > 2) {
                e.target.value = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
            } else if (valor.length > 0) {
                e.target.value = `(${valor}`;
            }
        });
    }

    if (dataInput) {
        dataInput.addEventListener('change', () => {
            if (dateWarning) dateWarning.textContent = '';
            if (!dataInput.value) {
                atualizarResumo();
                return;
            }
            const [ano, mes, dia] = dataInput.value.split('-').map(Number);
            const dataSelecionada = new Date(ano, mes - 1, dia);
            if (dataSelecionada.getDay() === 0) {
                if (dateWarning) {
                    dateWarning.textContent = 'Fechamos aos domingos. Escolha uma data de segunda a sábado.';
                }
                dataInput.value = '';
            }
            atualizarResumo();
        });
    }

    if (servicoSelect) servicoSelect.addEventListener('change', atualizarResumo);
    if (barbeiroSelect) barbeiroSelect.addEventListener('change', atualizarResumo);

    // ======================================================================
    // 6. LISTA DE AGENDAMENTOS CONFIRMADOS (RENDERIZAÇÃO + PERSISTÊNCIA)
    // ======================================================================
    let agendamentos = [];
    try {
        const salvos = localStorage.getItem('agendamentosImperial');
        if (salvos) {
            agendamentos = JSON.parse(salvos);
        }
    } catch (err) {
        agendamentos = [];
    }

    function salvarAgendamentos() {
        try {
            localStorage.setItem('agendamentosImperial', JSON.stringify(agendamentos));
        } catch (err) {
            // Ignora erro de armazenamento
        }
    }

    function escapeHTML(texto) {
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    }

    function renderizarAgendamentos() {
        if (!appointmentsList) return;

        if (!agendamentos.length) {
            appointmentsList.innerHTML = '<p class="empty-appointments">Nenhum agendamento confirmado ainda. Preencha o formulário acima e clique em <strong>Confirmar Agendamento</strong>.</p>';
            return;
        }

        appointmentsList.innerHTML = agendamentos.map(item => `
            <div class="appointment-card" data-id="${item.id}">
                <div>
                    <strong>${escapeHTML(item.nome)}</strong>
                    <div class="appointment-meta">${escapeHTML(item.servico)} • ${escapeHTML(item.barbeiro)}</div>
                    <div class="appointment-meta">📅 ${escapeHTML(item.dataFormatada)} às 🕒 ${escapeHTML(item.horario)} • 📱 ${escapeHTML(item.telefone)}</div>
                    <span class="appointment-badge">Confirmado</span>
                </div>
                <button type="button" class="btn-remove" data-remove-id="${item.id}" title="Cancelar agendamento">Remover</button>
            </div>
        `).join('');

        appointmentsList.querySelectorAll('[data-remove-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const idRemover = Number(btn.getAttribute('data-remove-id'));
                agendamentos = agendamentos.filter(a => a.id !== idRemover);
                salvarAgendamentos();
                renderizarAgendamentos();
            });
        });
    }

    if (clearAppointmentsBtn) {
        clearAppointmentsBtn.addEventListener('click', () => {
            agendamentos = [];
            salvarAgendamentos();
            renderizarAgendamentos();
        });
    }

    function fecharModal() {
        if (confirmModal) confirmModal.classList.remove('show');
    }

    if (closeModalBtn) closeModalBtn.addEventListener('click', fecharModal);
    if (confirmModal) {
        confirmModal.addEventListener('click', (e) => {
            if (e.target === confirmModal) fecharModal();
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (formFeedback) formFeedback.textContent = '';

            const nome = nomeInput ? nomeInput.value.trim() : '';
            const telefone = telefoneInput ? telefoneInput.value.trim() : '';
            const servico = servicoSelect ? servicoSelect.value : '';
            const barbeiro = barbeiroSelect ? barbeiroSelect.value : '';
            const dataRaw = dataInput ? dataInput.value : '';

            if (!nome) {
                if (formFeedback) formFeedback.textContent = 'Por favor, informe seu nome completo.';
                if (nomeInput) nomeInput.focus();
                return;
            }

            const digitosTelefone = telefone.replace(/\D/g, '');
            if (digitosTelefone.length < 10) {
                if (formFeedback) formFeedback.textContent = 'Informe um número de WhatsApp válido com DDD.';
                if (telefoneInput) telefoneInput.focus();
                return;
            }

            if (!dataRaw) {
                if (formFeedback) formFeedback.textContent = 'Selecione uma data de segunda a sábado.';
                if (dataInput) dataInput.focus();
                return;
            }

            const dataFormatada = formatarDataBR(dataRaw);
            const novoAgendamento = {
                id: Date.now(),
                nome,
                telefone,
                servico,
                barbeiro,
                dataFormatada,
                horario: horarioEscolhido
            };

            agendamentos.unshift(novoAgendamento);
            salvarAgendamentos();
            renderizarAgendamentos();

            const mensagemTexto = `Olá, Barbearia Imperial! Gostaria de confirmar meu agendamento:\n• Nome: ${nome}\n• WhatsApp: ${telefone}\n• Serviço: ${servico}\n• Barbeiro: ${barbeiro}\n• Data: ${dataFormatada} às ${horarioEscolhido}`;

            if (modalDetails) {
                modalDetails.innerHTML = `
                    <strong>${escapeHTML(nome)}</strong>, seu agendamento para <strong>${escapeHTML(servico)}</strong> com <strong>${escapeHTML(barbeiro)}</strong> foi registrado para <strong>${escapeHTML(dataFormatada)} às ${escapeHTML(horarioEscolhido)}</strong> e já aparece na lista abaixo.
                `;
            }

            if (whatsappLink) {
                whatsappLink.href = `https://wa.me/5511999999999?text=${encodeURIComponent(mensagemTexto)}`;
            }

            if (confirmModal) {
                confirmModal.classList.add('show');
            }

            if (nomeInput) nomeInput.value = '';
            if (telefoneInput) telefoneInput.value = '';
        });
    }

    atualizarResumo();
    renderizarAgendamentos();
});
