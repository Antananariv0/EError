import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';

import * as THREE from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';

@Component({
  selector: 'app-canvas-character',
  standalone: false,
  styleUrl: './canvas-character.scss',
  templateUrl: './canvas-character.html',
})
export class CanvasCharacter {
  @ViewChild('container') container!: ElementRef<HTMLCanvasElement>;

  colors = [
    0xff0000,
    0x00ff00,
    0xffff00
  ];

  light = new THREE.DirectionalLight(0xff0000, 30);

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    const percentX = event.clientX / window.innerWidth;
    const percentY = event.clientY / window.innerHeight;
    this.light.position.x = percentX * 4 - 2;
    this.light.position.y = (percentY * 4 - 2) * -1;
  }

  ngAfterViewInit(): void {
    const canvas = this.canvas;

    const clock = new THREE.Clock();

    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, 3));
    scene.add(this.light);

    const camera = new THREE.PerspectiveCamera(100, this.aspect, 0.1, 1000);
    camera.position.z = 1;
    camera.position.y = 1;



    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);



    const loader = new FBXLoader();
    let mixer: THREE.AnimationMixer | null = null;
    loader.load('models/Hip Hop Dancing.fbx', model => {
      model.scale.setScalar(0.008);
      mixer = new THREE.AnimationMixer(model);
      const action = mixer.clipAction(
        model.animations[0]
      );

      action.play();

      scene.add(model);
    });

    setInterval(() => this.light.color.setHSL(Math.random(), 1, 0.5), 800);

    renderer.setAnimationLoop(() => {
      const delta = clock.getDelta();
      mixer?.update(delta);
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
