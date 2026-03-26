import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-tendencias',
  imports: [],
  templateUrl: './tendencias.html',
  styleUrl: './tendencias.css',
})
export class Tendencias {
  public chartDuracionUrl: SafeResourceUrl;
  public chartTablaUrl: SafeResourceUrl;
  
  public vistaActual: string = 'popularity';

  private baseDuracionUrl = "https://charts.mongodb.com/charts-base-dato-ii-qfvrepv/embed/charts?id=b955e32d-1ba1-4b10-a8b3-286a925699be&maxDataAge=14400&theme=light&autoRefresh=true";
  private baseTablaUrl = "https://charts.mongodb.com/charts-base-dato-ii-qfvrepv/embed/charts?id=14c7d8c7-8528-4266-bb83-53eaf90b8991&maxDataAge=14400&theme=light&autoRefresh=true";

  constructor(private sanitizer: DomSanitizer) {
    this.chartDuracionUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.baseDuracionUrl);
    this.chartTablaUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.baseTablaUrl);
  }

  cambiarVista(event: any) {
    this.vistaActual = event.target.value;
  }
}