import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleComponent } from '../../../shared/article/article';

@Component({
  selector: 'app-art-lavorare-sito-ai',
  imports: [ArticleComponent, RouterLink],
  templateUrl: './lavorare-sul-sito-con-ai-senza-rischi.html',
})
export class LavorareSulSitoConAi {}
