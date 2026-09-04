import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';

import { Scene, Group, MathUtils, AmbientLight, PerspectiveCamera, WebGLRenderer, Light  } from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';

@Component({
  selector: 'app-canvas-house',
  standalone: false,
  styleUrl: './canvas-house.scss',
  templateUrl: './canvas-house.html',
})
export class CanvasHouse {
  @ViewChild('container') container!: ElementRef<HTMLCanvasElement>;

  group: Group | null = null;

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {

    const percentX = event.clientX / window.innerWidth;
    const percentY = event.clientY / window.innerHeight;
    const rotationY = MathUtils.lerp(MathUtils.degToRad(160), MathUtils.degToRad(200), percentX);
    const rotationX = MathUtils.lerp(-MathUtils.degToRad(10), MathUtils.degToRad(60), percentY);

    if (this.group) {
      this.group.rotation.y = rotationY;
      this.group.rotation.x = rotationX;
    }
  }
  ngAfterViewInit(): void {
    const canvas = this.canvas;

    const scene = new Scene();
    scene.add(new AmbientLight(0xffffff, 2));

    const camera = new PerspectiveCamera(75, this.aspect, 0.1, 1000);
    camera.position.z = 1.2;
    camera.position.y = 0.3;



    const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);



    const loader = new FBXLoader();
    loader.load('models/Low_poly_House.fbx', model => {
      model.scale.setScalar(0.0003);
      this.group = model;

      model.traverse(child => {
        if (child instanceof Light) {
          child.visible = false;
          child.intensity = 0;
        }
      });
      scene.add(model);
      }
    );


    renderer.setAnimationLoop(() => {
      renderer.render(scene, camera);
    });
  }

  get canvas() {
    return this.container.nativeElement
  }

  get aspect() {
    return this.canvas.clientWidth / this.canvas.clientHeight
  }
}
