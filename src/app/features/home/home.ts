import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
})
export class Home {
  public newReleases = [
    { title: 'MOTOMAMI', artist: 'ROSALÍA', image: 'https://i.scdn.co/image/ab67616d0000b27344d57a9f7331e2d40954b663' },
    { title: 'SOS', artist: 'SZA', image: 'https://i.scdn.co/image/ab67616d0000b27370ebdacc36e91c7827d092ca' },
    { title: 'RENAISSANCE', artist: 'Beyoncé', image: 'https://i.scdn.co/image/ab67616d0000b27361466048d08709e9959e1e2d' },
    { title: 'Harry\'s House', artist: 'Harry Styles', image: 'https://i.scdn.co/image/ab67616d0000b2732e8f2d31b4d0613346175e3c' },
  ];

  public trendingAlbums = [
    { title: 'Dawn FM', artist: 'The Weeknd', image: 'https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36' },
    { title: 'Midnights', artist: 'Taylor Swift', image: 'https://i.scdn.co/image/ab67616d0000b273bb54dde68cd23e2a268ae0f5' },
    { title: 'Future Nostalgia', artist: 'Dua Lipa', image: 'https://i.scdn.co/image/ab67616d0000b273bd6497f37475d4a65f973719' },
    { title: 'Un Verano Sin Ti', artist: 'Bad Bunny', image: 'https://i.scdn.co/image/ab67616d0000b27349d6942032e259aeaa5ffe5e' },
    { title: 'DATA', artist: 'Tainy', image: 'https://i.scdn.co/image/ab67616d0000b2736d594537651c6c0b05b38d38' },
  ];

  public featuredPlaylists = [
    { name: 'Pop Moderno Mix', color: 'from-orange-400 to-red-500' },
    { name: 'Rock Clásico Élite', color: 'from-orange-500 to-orange-700' },
    { name: 'Lo-Fi Hip Hop', color: 'from-yellow-500 to-orange-500' },
    { name: 'Chill Hits AM', color: 'from-red-400 to-pink-500' },
  ];

  public isModalOpen: boolean = false;
  public albumSeleccionado: any = null;

  abrirModal(album: any) {
    this.albumSeleccionado = album;
    this.isModalOpen = true;
  }

  cerrarModal() {
    this.isModalOpen = false;
    this.albumSeleccionado = null;
  }
}