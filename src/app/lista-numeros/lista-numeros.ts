import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-numeros',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './lista-numeros.html',
  styleUrl: './lista-numeros.css',
})
export class ListaNumeros {
  //Número que será digitado no input
  novoNumero: number | null = null;

  //Lista de numero
  listaNumeros: number[] = [];

  //Função para adicionar números na lista
  adicionarNumero() {
    //Verificar se novoNumero não esta vazio
    if (this.novoNumero !== null && !isNaN(this.novoNumero)) {
      //adiciona o numero na lista
      this.listaNumeros.push(this.novoNumero);
      this.novoNumero = null;
    }
  }
  //Remover um numero da lista
  removerNumero(index: number) {
    this.listaNumeros.splice(index, 1);
  }

  //Fazer a soma dos números adicionados
  get soma(): number {
    return this.listaNumeros.reduce((acc, num) => acc + num, 0);
  }

  //Calcular a média dos números adicionados
  get media(): number {
    return this.listaNumeros.length > 0
      ? this.soma / this.listaNumeros.length
      : 0;
  }
}
