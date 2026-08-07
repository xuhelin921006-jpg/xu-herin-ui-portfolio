import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Worker3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const width = container.clientWidth;
    const height = container.clientHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 1.65, 5.8);
    camera.lookAt(0, 1.05, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    const keyLight = new THREE.DirectionalLight(0x24fa4b, 2.2);
    keyLight.position.set(2.4, 4.2, 3.2);
    const cyanLight = new THREE.DirectionalLight(0x5cd7f2, 0.7);
    cyanLight.position.set(-3.2, 2.4, -2.2);
    scene.add(ambient, keyLight, cyanLight);

    const group = new THREE.Group();
    scene.add(group);

    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x14181f,
      roughness: 0.72,
      metalness: 0.22,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xd5a184,
      roughness: 0.72,
    });
    const clothMat = new THREE.MeshStandardMaterial({
      color: 0x1c2430,
      roughness: 0.85,
      metalness: 0.05,
    });
    const greenMat = new THREE.MeshStandardMaterial({
      color: 0x24fa4b,
      emissive: 0x24fa4b,
      emissiveIntensity: 0.85,
    });

    // Desk
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.1, 0.9), darkMat);
    deskTop.position.set(0, 1.04, 0);
    group.add(deskTop);

    [-0.78, 0.78].forEach((x) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.0, 0.72), darkMat);
      leg.position.set(x, 0.5, 0);
      group.add(leg);
    });

    // Monitor
    const monitorBase = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.4), darkMat);
    monitorBase.position.set(0.28, 1.11, -0.12);
    group.add(monitorBase);
    const monitorNeck = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.06), darkMat);
    monitorNeck.position.set(0.28, 1.25, -0.12);
    group.add(monitorNeck);
    const monitorBack = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.62, 0.06), darkMat);
    monitorBack.position.set(0.28, 1.42, -0.12);
    group.add(monitorBack);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.5), greenMat);
    screen.position.set(0.28, 1.42, -0.08);
    group.add(screen);

    // Keyboard
    const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.05, 0.28), darkMat);
    keyboard.position.set(0, 1.12, 0.3);
    group.add(keyboard);

    // Worker
    const person = new THREE.Group();
    person.position.set(0, 0, 0.52);
    group.add(person);

    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.56, 0.24), clothMat);
    leftLeg.position.set(-0.14, 0.28, 0);
    person.add(leftLeg);
    const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.56, 0.24), clothMat);
    rightLeg.position.set(0.14, 0.28, 0);
    person.add(rightLeg);

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.82, 0.4), clothMat);
    body.position.set(0, 0.9, 0);
    person.add(body);

    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.44, 1.18, 0);
    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.64, 0.18), clothMat);
    leftArm.position.set(0, -0.3, 0);
    leftArmGroup.add(leftArm);
    person.add(leftArmGroup);

    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.44, 1.18, 0);
    const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.64, 0.18), clothMat);
    rightArm.position.set(0, -0.3, 0);
    rightArmGroup.add(rightArm);
    person.add(rightArmGroup);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.48, 0);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.3), skinMat);
    head.position.y = 0.08;
    headGroup.add(head);
    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.32), darkMat);
    hair.position.y = 0.24;
    headGroup.add(hair);
    person.add(headGroup);

    // Floating particles
    const particleMat = new THREE.MeshBasicMaterial({ color: 0x24fa4b, transparent: true, opacity: 0.35 });
    const particles = Array.from({ length: 26 }, () => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.012 + Math.random() * 0.018, 6, 6), particleMat);
      mesh.position.set((Math.random() - 0.5) * 3.4, 0.4 + Math.random() * 2.4, -0.8 - Math.random() * 1.6);
      scene.add(mesh);
      return { mesh, speed: 0.12 + Math.random() * 0.24, offset: Math.random() * Math.PI * 2 };
    });

    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      rightArmGroup.rotation.x = -0.9 + Math.sin(elapsed * 7.4) * 0.14;
      leftArmGroup.rotation.x = -0.86 + Math.sin(elapsed * 6.8 + 0.8) * 0.08;
      headGroup.rotation.y = Math.sin(elapsed * 0.6) * 0.16;
      headGroup.rotation.x = Math.sin(elapsed * 1.1) * 0.035;
      screen.material.emissiveIntensity = 0.75 + Math.sin(elapsed * 2.2) * 0.2;
      particles.forEach(({ mesh, speed, offset }) => {
        mesh.position.y += Math.sin(elapsed * speed + offset) * 0.0008;
        mesh.rotation.y += 0.008;
      });
      renderer.render(scene, camera);
    };
    renderer.setAnimationLoop(animate);

    const onResize = () => {
      const nextWidth = container.clientWidth;
      const nextHeight = container.clientHeight;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener('resize', onResize);
      particles.forEach(({ mesh }) => {
        scene.remove(mesh);
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      scene.traverse((child) => {
        if (child.isMesh) {
          child.geometry.dispose();
          child.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="worker-3d" aria-label="正在工作的 3D 设计师形象" />;
}
