const API_URL = 'http://localhost:8080/api/estacionamento';

        function formatarData(dataString) {
            if (!dataString) return "Data não registrada";
            const data = new Date(dataString);
            return data.toLocaleString('pt-BR', { 
                day: '2-digit', month: '2-digit', year: 'numeric', 
                hour: '2-digit', minute: '2-digit', second: '2-digit'
            });
        }

        async function carregarDados() {
            try {
                //Vagas
                const resVagas = await fetch(`${API_URL}/vagas`);
                const vagas = await resVagas.json();
                document.getElementById('vagas-count').innerText = vagas;

                //Entradas e Saídas 
                const resEntradas = await fetch(`${API_URL}/entradas`);
                const entradas = await resEntradas.json();
                document.getElementById('entradas-count').innerText = entradas.length;
                renderizarLista(entradas, 'lista-entradas', 'text-blue-600');

                const resSaidas = await fetch(`${API_URL}/saidas`);
                const saidas = await resSaidas.json();
                document.getElementById('saidas-count').innerText = saidas.length;
                renderizarLista(saidas, 'lista-saidas', 'text-red-600');

                //Turnos
                const resTurnos = await fetch(`${API_URL}/resumo/entradas/hoje`);
                if(resTurnos.ok) {
                    const turnos = await resTurnos.json();
                    document.getElementById('turno-manha').innerText = turnos.turno_manha !== undefined ? turnos.turno_manha : '--';
                    document.getElementById('turno-tarde').innerText = turnos.turno_tarde !== undefined ? turnos.turno_tarde : '--';
                    document.getElementById('turno-noite').innerText = turnos.turno_noite !== undefined ? turnos.turno_noite : '--';
                    document.getElementById('total-dia').innerText = turnos.total_dia !== undefined ? turnos.total_dia : '--';
                }

            } catch (error) {
                console.error("Erro ao buscar dados da API:", error);
            }
        }

        function renderizarLista(dados, idElemento, corTexto) {
            const ul = document.getElementById(idElemento);
            ul.innerHTML = ''; 

            if (dados.length === 0) {
                ul.innerHTML = '<li class="py-3 text-gray-500">Nenhum registro encontrado.</li>';
                return;
            }

            const dadosRecentes = dados.slice().reverse().slice(0, 20);

            dadosRecentes.forEach(item => {
                const li = document.createElement('li');
                li.className = 'py-3 flex justify-between items-center';
                li.innerHTML = `
                    <div>
                        <p class="font-semibold ${corTexto}">${item.evento || 'Evento Desconhecido'}</p>
                        <p class="text-xs text-gray-500">${item.local || 'Local não informado'}</p>
                    </div>
                    <span class="text-sm text-gray-600 font-mono bg-gray-100 px-2 py-1 rounded">
                        ${formatarData(item.data)}
                    </span>
                `;
                ul.appendChild(li);
            });
        }

        window.onload = carregarDados;
        setInterval(carregarDados, 3000);