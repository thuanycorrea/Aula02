import { LowerCasePipe, UpperCasePipe } from '@angular/common';
import { Component,signal } from '@angular/core';

@Component({
  selector: 'app-news',
  imports: [UpperCasePipe, LowerCasePipe],
  templateUrl: './news.html',
  styleUrl: './news.css',
})
export class News {
  name= 'teste';
  nome = signal('thuany');

 mensagem(): string {
  return 'Olá, tudo bem?';
};
  mudarNome(){
    this.nome.set('Thuthu');
  };

  mostrarNome(){
    console.log(this.nome());
  };

  nomeToUpperCase(){
    this.nome.update((nome)=> nome.toUpperCase());
  }

}
