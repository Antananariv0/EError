import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';

@Component({
  selector: 'app-map-houses',
  standalone: false,
  templateUrl: './map-houses.html',
  styleUrl: './map-houses.scss'
})
export class MapHouses implements OnInit {

  center: google.maps.LatLngLiteral = {
    lat: 50.045,
    lng: 36.26
  };

  zoom = 15;

  options: google.maps.MapOptions = {
    mapTypeId: 'roadmap',
    zoomControl: true,
    streetViewControl: false,
    fullscreenControl: true
  };

  markerOptions: google.maps.MarkerOptions = {};

  houses = [
    {
      id: 1,
      title: '3 кімнати — $30 000',
      address: 'вулиця Гацева, 1, Харків, Україна',
      url: 'https://www.olx.ua/d/uk/obyavlenie/d1a-prodam-3-kmnatnu-kvartiru-pyatihatki-bam-vul-gatseva-IDVPGRN.html'
    },
    {
      id: 2,
      title: '1 кімната — $20 000',
      address: 'П’ятихатки, Харків, Україна',
      url: 'https://www.olx.ua/d/uk/obyavlenie/prostornaya-1-komnatnaya-kvartira-v-pyatihatkah-ID11OeTu.html'
    },
    {
      id: 3,
      title: '3 кімнати — $30 000',
      address: 'проспект Академіка Курчатова, 11, Харків, Україна',
      url: 'https://www.olx.ua/d/uk/obyavlenie/3k-56m2-pyatihatki-akademika-kurchatova-pr-11-re-135170-prodazh-kvartiri-harkv-re-135170-ID10I7aS.html'
    },
    {
      id: 4,
      title: '2 кімнати — $27 000',
      address: 'бульвар Миру, 1, Харків, Україна',
      url: 'https://www.olx.ua/d/uk/obyavlenie/prodam-2-kmnatnu-kvartiru-ta-garazh-pyatihatki-zhukovskogo-ID112I56.html'
    }
  ];

  markers: {
    id: number;
    title: string;
    position: google.maps.LatLngLiteral;
    url: string;
  }[] = [];

  constructor(private cdr: ChangeDetectorRef, private zone: NgZone) {}

  ngOnInit(): void {

    this.markerOptions = {
      icon: {
        url: '/images/house.png',
        scaledSize: new google.maps.Size(40, 45),
        anchor: new google.maps.Point(20, 45)
      },
      cursor: 'pointer'
    };

    const geocoder = new google.maps.Geocoder();

    this.houses.forEach(house => {

      geocoder.geocode(
        { address: house.address },
        (results, status) => {

          if (status === 'OK' && results?.length) {

            const location = results[0].geometry.location;

            this.zone.run(() => {
            this.markers = [
              ...this.markers,
              {
                id: house.id,
                title: house.title,
                position: {
                  lat: location.lat(),
                  lng: location.lng()
                },
                url: house.url
              }
            ];

            this.cdr.markForCheck();
            });
            console.log('Маркер додано:', house.title, location.toJSON());

          } else {
            console.warn(
              'Помилка пошуку адреси:',
              house.address,
              status
            );
          }
        }
      );
    });
  }

  openApartment(url: string): void {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
