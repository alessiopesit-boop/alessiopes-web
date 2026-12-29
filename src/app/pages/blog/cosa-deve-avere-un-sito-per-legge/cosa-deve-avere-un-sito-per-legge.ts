import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleComponent } from '../../../shared/article/article';

@Component({
  selector: 'app-art-sito-per-legge',
  imports: [ArticleComponent, RouterLink],
  templateUrl: './cosa-deve-avere-un-sito-per-legge.html',
})
export class CosaDeveAvereUnSitoPerLegge {}
