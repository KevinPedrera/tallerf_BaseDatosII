import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-estadisticas',
  imports: [],
  templateUrl: './estadisticas.html',
  styleUrl: './estadisticas.css',
})
export class Estadisticas {
  public chartArtistasUrl: SafeResourceUrl;
  public chartGenerosUrl: SafeResourceUrl;
  public chartEnergiaUrl: SafeResourceUrl;
  
  public graficaActual: string = 'todas';

  private baseArtistasUrl = "https://charts.mongodb.com/charts-base-dato-ii-qfvrepv/embed/charts?id=925d53a5-09a9-432d-a0a8-f9c5ed0ee18f&maxDataAge=14400&theme=light&autoRefresh=true";
  private baseGenerosUrl = "https://charts.mongodb.com/charts-base-dato-ii-qfvrepv/embed/charts?id=c0c43b89-b399-46d4-93e8-21d9d2582752&maxDataAge=14400&theme=light&autoRefresh=true";
  private baseEnergiaUrl = "https://charts.mongodb.com/charts-base-dato-ii-qfvrepv/embed/charts?id=8ef3c994-560e-4b71-9d89-5fbe2733c3b3&maxDataAge=14400&theme=light&autoRefresh=true";

  constructor(private sanitizer: DomSanitizer) {
    this.chartArtistasUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.baseArtistasUrl);
    this.chartGenerosUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.baseGenerosUrl);
    this.chartEnergiaUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.baseEnergiaUrl);
  }

  filtrarPorGenero(event: any) {
    const cat = event.target.value;
    
    const nuevaUrlArt = cat !== 'todos'
      ? `${this.baseArtistasUrl}&filter={"track_genre":"${cat}"}`
      : this.baseArtistasUrl;
      
    const nuevaUrlGen = cat !== 'todos'
      ? `${this.baseGenerosUrl}&filter={"track_genre":"${cat}"}`
      : this.baseGenerosUrl;
      
    const nuevaUrlEne = cat !== 'todos'
      ? `${this.baseEnergiaUrl}&filter={"track_genre":"${cat}"}`
      : this.baseEnergiaUrl;

    this.chartArtistasUrl = this.sanitizer.bypassSecurityTrustResourceUrl(nuevaUrlArt);
    this.chartGenerosUrl = this.sanitizer.bypassSecurityTrustResourceUrl(nuevaUrlGen);
    this.chartEnergiaUrl = this.sanitizer.bypassSecurityTrustResourceUrl(nuevaUrlEne);
  }

  cambiarGrafica(event: any) {
    this.graficaActual = event.target.value;
  }
}