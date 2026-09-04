import { Component, ElementRef, ViewChild } from '@angular/core';
import * as THREE from 'three';

@Component({
  selector: 'app-canvas-cube',
  standalone: false,
  styleUrl: './canvas-cube.scss',
  templateUrl: './canvas-cube.html',
})
export class CanvasCube {
  @ViewChild('container') container!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit() {
    const canvas = this.canvas;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(75, this.aspect, 0.1, 1000);
    camera.position.z = 2;



    const renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true});
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);



    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({ color: 0x008080, wireframe: true });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);



    renderer.setAnimationLoop(() => {
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;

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
