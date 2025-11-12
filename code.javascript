   // Initialize scene, camera, renderer
   const scene = new THREE.Scene();
   const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
   const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas') });
   renderer.setSize(window.innerWidth, window.innerHeight);

   // Add lighting
   const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
   scene.add(ambientLight);
   const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
   directionalLight.position.set(1, 1, 1);
   scene.add(directionalLight);

   // Create floating cubes for social media (each cube links to a platform)
   const geometry = new THREE.BoxGeometry(1, 1, 1);
   const materials = [
       new THREE.MeshLambertMaterial({ color: 0x1da1f2 }), // Twitter blue
       new THREE.MeshLambertMaterial({ color: 0xe4405f }), // Instagram pink
       // Add more materials for other platforms
   ];
   const socialLinks = [
       'https://twitter.com/yourgamerhandle',
       'https://instagram.com/yourgamerhandle',
       // Add URLs
   ];

   const cubes = [];
   materials.forEach((material, index) => {
       const cube = new THREE.Mesh(geometry, material);
       cube.position.set((index - 1) * 2, 0, -5); // Position them in a row
       cube.userData = { url: socialLinks[index] }; // Store link
       scene.add(cube);
       cubes.push(cube);
   });

   // Add mouse interaction for clicking
   const raycaster = new THREE.Raycaster();
   const mouse = new THREE.Vector2();
   function onMouseClick(event) {
       mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
       mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
       raycaster.setFromCamera(mouse, camera);
       const intersects = raycaster.intersectObjects(cubes);
       if (intersects.length > 0) {
           window.open(intersects[0].object.userData.url, '_blank');
       }
   }
   window.addEventListener('click', onMouseClick);

   // Animation loop
   function animate() {
       requestAnimationFrame(animate);
       cubes.forEach(cube => cube.rotation.x += 0.01); // Rotate cubes
       renderer.render(scene, camera);
   }
   animate();

   // Handle window resize
   window.addEventListener('resize', () => {
       camera.aspect = window.innerWidth / window.innerHeight;
       camera.updateProjectionMatrix();
       renderer.setSize(window.innerWidth, window.innerHeight);
   });
   