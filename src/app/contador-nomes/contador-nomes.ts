import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contador-nomes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contador-nomes.html',
  styleUrls: ['./contador-nomes.css'],
})
export class ContadorNomes {
  novoNome: string = '';
  listaNomes: string[] = [];

  adicionarNome() {
    if (this.novoNome.trim()) {
      this.listaNomes.push(this.novoNome.trim());
      this.novoNome = '';
    }
  }

  removerNome(index: number) {
    this.listaNomes.splice(index, 1);
  }

  get totalNomes(): number {
    return this.listaNomes.length;
  }
}
