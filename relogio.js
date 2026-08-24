class RelogioBrasilia {
  constructor(elementoHora, elementoData) {
    this.elementoHora = elementoHora;
    this.elementoData = elementoData;
    this.fusoHorario = 'America/Sao_Paulo';
  }

  obterDataAtual() {
    return new Date(
      new Date().toLocaleString('en-US', { timeZone: this.fusoHorario })
    );
  }

  formatarHora(data) {
    const horas = String(data.getHours()).padStart(2, '0');
    const minutos = String(data.getMinutes()).padStart(2, '0');
    const segundos = String(data.getSeconds()).padStart(2, '0');
    return `${horas}:${minutos}:${segundos}`;
  }

  formatarData(data) {
    return data.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  }

  atualizar() {
    const agora = this.obterDataAtual();
    this.elementoHora.textContent = this.formatarHora(agora);
    this.elementoData.textContent = this.formatarData(agora);
  }

  iniciar(intervaloMs = 1000) {
    this.atualizar();
    setInterval(() => this.atualizar(), intervaloMs);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const elementoHora = document.getElementById('hora');
  const elementoData = document.getElementById('data');

  const relogio = new RelogioBrasilia(elementoHora, elementoData);
  relogio.iniciar();
});