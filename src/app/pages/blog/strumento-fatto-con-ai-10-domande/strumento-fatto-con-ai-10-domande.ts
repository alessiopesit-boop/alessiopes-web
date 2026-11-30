import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleComponent } from '../../../shared/article/article';

@Component({
  selector: 'app-art-strumento-ai',
  imports: [ArticleComponent, RouterLink],
  templateUrl: './strumento-fatto-con-ai-10-domande.html',
})
export class StrumentoFattoConAi {}
