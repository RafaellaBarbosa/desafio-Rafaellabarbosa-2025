class AbrigoAnimais {
    constructor() {
    this.animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };
  }

  
    getBrinquedosValidos(brinquedosStr) {
    if (!brinquedosStr) return [];
    const itens = brinquedosStr.split(',').map(t => t.trim().toUpperCase());

    const set = new Set(itens);
    if (set.size !== itens.length) {
      throw new Error('Brinquedo inválido');
    }

    for (let b of itens) {
      if (!this.brinquedosValidos.includes(b)) {
        throw new Error('Brinquedo inválido');
      }
    }
    return itens;
  }

   getAnimaisValidos(animaisStr) {
    if (!animaisStr) return [];
    const itens = animaisStr.split(',').map(a => a.trim());

    const set = new Set(itens);
    if (set.size !== itens.length) {
      throw new Error('Animal inválido');
    }

    for (let a of itens) {
      if (!this.animais[a]) {
        throw new Error('Animal inválido');
      }
    }
    return itens;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
  }
}

export { AbrigoAnimais as AbrigoAnimais };
