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

    this.brinquedosValidos = [
      'RATO',
      'BOLA',
      'LASER',
      'CAIXA',
      'NOVELO',
      'SKATE',
    ];
  }

    getBrinquedosValidos(brinquedosStr) {
    if (!brinquedosStr) return [];
    const itens = brinquedosStr.split(',').map((t) => t.trim().toUpperCase());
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
    const itens = animaisStr.split(',').map((a) => a.trim());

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
    try {
      const pessoa1 = this.getBrinquedosValidos(brinquedosPessoa1);
      const pessoa2 = this.getBrinquedosValidos(brinquedosPessoa2);
      const listaAnimais = this.getAnimaisValidos(ordemAnimais);

      let resultado = [];
      let adotados = { pessoa1: 0, pessoa2: 0 };

      for (let nomeAnimal of listaAnimais) {
        const animal = this.animais[nomeAnimal];

        if (!animal) {
          return { erro: 'Animal inválido' };
        }

        let cond1 = this.verificaBrinquedos(
          pessoa1,
          animal.brinquedos,
          animal.tipo === 'jabuti'
        );
        let cond2 = this.verificaBrinquedos(
          pessoa2,
          animal.brinquedos,
          animal.tipo === 'jabuti'
        );

        let dono = 'abrigo';

        if (cond1 && !cond2 && adotados.pessoa1 < 3) {
          dono = 'pessoa 1';
          adotados.pessoa1++;
        } else if (!cond1 && cond2 && adotados.pessoa2 < 3) {
          dono = 'pessoa 2';
          adotados.pessoa2++;
        } else if (cond1 && cond2) {
          dono = 'abrigo';
        }

        resultado.push(`${nomeAnimal} - ${dono}`);
      }

      const loco = resultado.find((r) => r.startsWith('Loco'));
      if (loco && loco.endsWith('pessoa 1')) {
        if (!resultado.some((r) => r.endsWith('pessoa 1') && !r.startsWith('Loco'))) {
          resultado = resultado.map((r) =>
            r.startsWith('Loco') ? 'Loco - abrigo' : r
          );
        }
      }
      if (loco && loco.endsWith('pessoa 2')) {
        if (!resultado.some((r) => r.endsWith('pessoa 2') && !r.startsWith('Loco'))) {
          resultado = resultado.map((r) =>
            r.startsWith('Loco') ? 'Loco - abrigo' : r
          );
        }
      }

      return { lista: resultado.sort() };
    } catch (e) {
      return { erro: e.message };
    }
  }


  verificaBrinquedos(listaPessoa, brinquedosAnimal, ignorarOrdem) {
    if (ignorarOrdem) {
      return brinquedosAnimal.every((b) => listaPessoa.includes(b));
    }

    let i = 0;
    for (let item of listaPessoa) {
      if (item === brinquedosAnimal[i]) {
        i++;
      }
      if (i === brinquedosAnimal.length) return true;
    }
    return false;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
