import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleComponent } from '../../../shared/article/article';

@Component({
  selector: 'app-art-lavorare-sito',
  imports: [ArticleComponent, RouterLink],
  templateUrl: './lavorare-sul-tuo-sito-senza-rischi.html',
})
export class LavorareSulTuoSito {}
