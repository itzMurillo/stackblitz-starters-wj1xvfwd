import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-compras',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './lista-compras.html',
  styleUrl: './lista-compras.css',
})
export class ListaCompras {
  //Número e preço que serão digitados no input
  novoProduto: string = '';
  novoPreco: number | null = null;

  //Lista de preços e produtos
  listaPrecos: number[] = [];
  listaProdutos: string[] = [];

  //Função para adicionar produtos e preços na lista
  adicionarProduto() {
    //Verificar se novoProduto e novoPreco não estão vazios
    if (
      this.novoProduto.trim() &&
      this.novoPreco !== null &&
      this.novoPreco >= 0
    ) {
      //adiciona o produto e preço na lista
      this.listaProdutos.push(this.novoProduto);
      this.listaPrecos.push(this.novoPreco);
      //Limpa os inputs
      this.novoProduto = '';
      this.novoPreco = null;
    }
  }
  //Remover um produto e preço da lista
  removerProduto(index: number) {
    this.listaProdutos.splice(index, 1);
    this.listaPrecos.splice(index, 1);
  }

  //Fazer a soma dos preços dos produtos
  get valorTotal(): number {
    return this.listaPrecos.reduce((acc, valor) => acc + valor, 0);
  }
}
