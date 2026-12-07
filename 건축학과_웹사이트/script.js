// Architectural Portfolio Data & Logic
const projectsData = [
    {
        id: 1,
        title: "빛의 교회 (Church of the Light) - 안도 타다오",
        category: "cultural",
        year: "1989 / 완공",
        location: "일본 오사카부 이바라키시 (Ibaraki, Osaka)",
        area: "연면적 약 113 ㎡ / 지상 1층",
        structure: "노출 콘크리트 (Exposed Concrete)",
        concept: "일본의 건축가 안도 타다오가 설계한 대표작으로, 장식과 색채를 배제한 노출 콘크리트 박스 안에 정면 벽체를 십자가 형태로 관통시켜 자연광이 스며들도록 계획한 공간입니다. 어두운 실내와 강렬한 빛의 십자가가 만들어내는 극적인 대비를 통해 빛의 본질과 숭고한 공간감을 경험하게 합니다.",
        images: [
            "https://commons.wikimedia.org/wiki/Special:FilePath/Church_of_Light.JPG?width=1200",
            "https://commons.wikimedia.org/wiki/Special:FilePath/Church_of_the_Light_exterior.jpg?width=1200"
        ]
    },
    {
        id: 2,
        title: "유니테 다비타시옹 (Unité d'Habitation) - 르 코르뷔지에",
        category: "urban",
        year: "1952 / 완공",
        location: "프랑스 마르세유 (Marseille, France)",
        area: "길이 137m, 폭 24m, 높이 56m / 지상 18층 (337세대)",
        structure: "노출 콘크리트(Béton Brut) + 필로티(Pilotis) 구조",
        concept: "근대 건축의 거장 르 코르뷔지에가 전후 주거 문제 해결을 위해 설계한 집합주거의 원형입니다. 거대한 필로티 위에 건물을 들어 올리고, 내부에 상점가(내부 가로)와 복층형 주거 유닛(메조네트), 옥상 정원과 보육시설을 통합한 '수직 정원 도시'이자 브루탈리즘 건축의 기념비적 작품입니다.",
        images: [
            "https://commons.wikimedia.org/wiki/Special:FilePath/Marseille_Le_Corbusier.jpg?width=1200",
            "https://commons.wikimedia.org/wiki/Special:FilePath/Unit%C3%A9_d%27Habitation_de_Marseille_4.JPG?width=1200"
        ]
    },
    {
        id: 3,
        title: "낙수장 (Fallingwater) - 프랭크 로이드 라이트",
        category: "residential",
        year: "1939 / 완공",
        location: "미국 펜실베이니아주 베어런 (Mill Run, Pennsylvania)",
        area: "연면적 약 495 ㎡ (본관·게스트하우스 포함)",
        structure: "철근콘크리트 캔틸레버(Cantilever) + 현지 사암(Sandstone)",
        concept: "미국의 거장 프랭크 로이드 라이트가 자연과 건축의 완벽한 조화를 추구하며 설계한 '유기적 건축'의 걸작입니다. 계곡의 폭포 바로 위에 수평으로 뻗어 나온 대담한 콘크리트 캔틸레버 테라스와 현지에서 채취한 자연석 벽체가 어우러져, 건물이 대지 위에 놓인 것이 아니라 자연의 일부로 자라난 듯한 공간 경험을 선사합니다.",
        images: [
            "https://commons.wikimedia.org/wiki/Special:FilePath/Fallingwater_2007.jpg?width=1200",
            "https://commons.wikimedia.org/wiki/Special:FilePath/Frank_Lloyd_Wright_-_Fallingwater_interior_2.JPG?width=1200"
        ]
    }
];

// --- 1. Project Modal Logic ---
function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;

    const modalBody = document.getElementById('modal-content-body');
    modalBody.innerHTML = `
        <div style="margin-bottom: 1.5rem;">
            <span style="color: var(--accent); font-size: 0.85rem; font-weight: 600;">${project.category.toUpperCase()} | ${project.year}</span>
            <h2 style="font-family: var(--font-heading); font-size: 2rem; margin: 0.4rem 0 1rem 0;">${project.title}</h2>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; background: rgba(15, 23, 42, 0.04); padding: 1.2rem; border-radius: var(--radius-sm); border: 1px solid var(--border);">
            <div><strong>대지위치:</strong> <span style="color: var(--text-secondary);">${project.location}</span></div>
            <div><strong>규모/면적:</strong> <span style="color: var(--text-secondary);">${project.area}</span></div>
            <div style="grid-column: span 2;"><strong>구조 및 재료:</strong> <span style="color: var(--text-secondary);">${project.structure}</span></div>
        </div>

        <div style="margin-bottom: 2rem;">
            <h4 style="margin-bottom: 0.5rem; color: var(--accent);">설계 개념 (Design Statement)</h4>
            <p style="color: var(--text-secondary); line-height: 1.8;">${project.concept}</p>
        </div>

        <div style="display: flex; flex-direction: column; gap: 1.2rem;">
            <h4 style="margin-bottom: 0.2rem; color: var(--accent);">주요 렌더링 및 다이어그램</h4>
            ${project.images.map(img => `<img src="${img}" style="width: 100%; border-radius: 8px; border: 1px solid var(--border);" loading="lazy">`).join('')}
        </div>
        
        <div style="margin-top: 2rem; text-align: right;">
            <a href="#design-rationale" class="btn-secondary" onclick="closeProjectModal()" style="display: inline-flex; text-decoration: none;">
                <span class="sparkle">✦</span> 관점별 핵심 설계 해설 보기 ↗
            </a>
        </div>
    `;

    document.getElementById('project-modal').classList.add('show');
}

function closeProjectModal(e) {
    if (!e || e.target.id === 'project-modal' || e.target.classList.contains('btn-close') || e.target.tagName === 'A') {
        document.getElementById('project-modal').classList.remove('show');
    }
}

function openAboutModal(e) {
    if (e) e.preventDefault();

    const modalBody = document.getElementById('modal-content-body');
    modalBody.innerHTML = `
        <div style="margin-bottom: 1.5rem;">
            <span style="color: var(--accent); font-size: 0.85rem; font-weight: 600;">ABOUT US</span>
            <h2 style="font-family: var(--font-heading); font-size: 2rem; margin: 0.4rem 0 1rem 0;">신구대학교 건축학과 이윤서</h2>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; background: rgba(15, 23, 42, 0.04); padding: 1.2rem; border-radius: var(--radius-sm); border: 1px solid var(--border);">
            <div><strong>소속:</strong> <span style="color: var(--text-secondary);">신구대학교 건축학과</span></div>
            <div><strong>이름:</strong> <span style="color: var(--text-secondary);">이윤서</span></div>
            <div style="grid-column: span 2;"><strong>이메일:</strong> <span style="color: var(--text-secondary);">2025135020@g.shingu.ac.kr</span></div>
        </div>

        <div>
            <h4 style="margin-bottom: 0.5rem; color: var(--accent);">소개 (Introduction)</h4>
            <p style="color: var(--text-secondary); line-height: 1.8;">
                빛의 교회, 낙수장, 유니테 다비타시옹에서 드러나는 자연과의 조화, 재료의 물성, 비례와 질서에 깊은 관심을 가지고 있습니다. 공간이 사람의 움직임과 시선, 일상의 흐름에 미치는 영향을 고민하며, 명확한 구조 위에 진정성 있는 이야기를 담은 작업을 제작하며 건축을 탐구하는 학생입니다.
            </p>
        </div>
    `;

    document.getElementById('project-modal').classList.add('show');
}

// --- 2. Filter Button Logic ---
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// --- 3. Three.js Interactive 3D Massing Viewer (13주차 MCP 연계 데모) ---
let scene, camera, renderer, controls, massGroup;
let isWireframe = false;
let isRotating = false;

function initThreeViewer() {
    const container = document.getElementById('three-canvas-wrap');
    if (!container) return;

    // Scene & Camera
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4f4f5);

    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(10, 22, 46);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // OrbitControls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 3, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.02; // Don't go below ground

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(20, 40, 20);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.3);
    dirLight2.position.set(-20, 10, -20);
    scene.add(dirLight2);

    // Architectural Ground Grid
    const gridHelper = new THREE.GridHelper(70, 70, 0xbbbbbf, 0xe4e4e7);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // Create Horizontal Comparative Massing: Church of the Light | Fallingwater | Unite d'Habitation
    massGroup = new THREE.Group();

    const concreteMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.55, metalness: 0.05 });
    const darkConcreteMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.65, metalness: 0.05 });
    const crossLightMat = new THREE.MeshStandardMaterial({ color: 0x5eead4, emissive: 0x5eead4, emissiveIntensity: 0.9, roughness: 0.1 });
    const cantileverMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.4, metalness: 0.05 });
    const stoneCoreMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.85, metalness: 0.05 });
    const waterMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65, roughness: 0.15 });
    const uniteBodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5, metalness: 0.05 });
    const uniteAccentMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.45, metalness: 0.08 });

    const addPart = (geometry, material, x, y, z, name, rotY = 0) => {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, y, z);
        if (rotY) mesh.rotation.y = rotY;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.name = name;
        mesh.userData.defaultMaterial = material;
        massGroup.add(mesh);
        return mesh;
    };

    // --- 1. Left (x = -14): Church of the Light (빛의 교회) ---
    const cX = -14;
    addPart(new THREE.BoxGeometry(6.8, 0.4, 13.6), darkConcreteMat, cX, 0.2, 0, 'church'); // Plinth
    addPart(new THREE.BoxGeometry(0.35, 4.8, 12), concreteMat, cX - 2.825, 2.8, 0, 'church'); // Left wall
    addPart(new THREE.BoxGeometry(0.35, 4.8, 12), concreteMat, cX + 2.825, 2.8, 0, 'church'); // Right wall
    addPart(new THREE.BoxGeometry(6, 4.8, 0.35), concreteMat, cX, 2.8, -5.825, 'church'); // Rear wall
    addPart(new THREE.BoxGeometry(6, 0.35, 12), concreteMat, cX, 5.025, 0, 'church'); // Roof
    // 4-quadrant front altar wall leaving cruciform slit
    const cGap = 0.28;
    const cQuadW = (6 - cGap) / 2;
    addPart(new THREE.BoxGeometry(cQuadW, 1.5, 0.35), concreteMat, cX - (cGap / 2 + cQuadW / 2), 4.45, 5.825, 'church');
    addPart(new THREE.BoxGeometry(cQuadW, 1.5, 0.35), concreteMat, cX + (cGap / 2 + cQuadW / 2), 4.45, 5.825, 'church');
    addPart(new THREE.BoxGeometry(cQuadW, 3.0, 0.35), concreteMat, cX - (cGap / 2 + cQuadW / 2), 1.9, 5.825, 'church');
    addPart(new THREE.BoxGeometry(cQuadW, 3.0, 0.35), concreteMat, cX + (cGap / 2 + cQuadW / 2), 1.9, 5.825, 'church');
    // Glowing Cross Slit + 15° Diagonal Wall
    addPart(new THREE.BoxGeometry(0.24, 4.5, 0.2), crossLightMat, cX, 2.8, 5.85, 'church');
    addPart(new THREE.BoxGeometry(5.5, 0.24, 0.2), crossLightMat, cX, 3.55, 5.85, 'church');
    addPart(new THREE.BoxGeometry(0.35, 5.2, 11.5), uniteAccentMat, cX - 0.5, 2.6, -1.6, 'church', Math.PI / 12);

    // --- 2. Center (x = 0): Fallingwater (낙수장) ---
    const fX = 0;
    addPart(new THREE.BoxGeometry(11, 0.3, 12), waterMat, fX, 0.15, 0.5, 'fallingwater'); // Bear Run stream
    addPart(new THREE.BoxGeometry(5.5, 1.2, 5.5), stoneCoreMat, fX - 1.5, 0.9, -2.2, 'fallingwater'); // Rock ledge
    addPart(new THREE.BoxGeometry(2.6, 8.2, 2.8), stoneCoreMat, fX - 0.8, 4.1, -1.8, 'fallingwater'); // Vertical stone core
    // Cantilevered Horizontal Terraces
    addPart(new THREE.BoxGeometry(9.2, 0.85, 5.2), cantileverMat, fX + 0.5, 2.6, 1.8, 'fallingwater'); // Main lower terrace
    addPart(new THREE.BoxGeometry(5.4, 0.85, 7.2), cantileverMat, fX - 1.6, 4.4, 1.2, 'fallingwater'); // Mid perpendicular cantilever
    addPart(new THREE.BoxGeometry(4.2, 0.75, 4.2), cantileverMat, fX - 0.4, 6.2, -1.0, 'fallingwater'); // Top roof slab

    // --- 3. Right (x = +14): Unité d'Habitation (유니테 다비타시옹) ---
    const uX = 14;
    addPart(new THREE.BoxGeometry(6.8, 0.35, 15.6), darkConcreteMat, uX, 0.175, 0, 'unite'); // Base plinth
    // Pilotis columns (2 rows x 5 pairs)
    for (let pz = -5.6; pz <= 5.6; pz += 2.8) {
        addPart(new THREE.BoxGeometry(0.6, 1.8, 0.7), darkConcreteMat, uX - 1.7, 1.25, pz, 'unite');
        addPart(new THREE.BoxGeometry(0.6, 1.8, 0.7), darkConcreteMat, uX + 1.7, 1.25, pz, 'unite');
    }
    // Main monolithic slab block
    addPart(new THREE.BoxGeometry(4.8, 7.2, 13.6), uniteBodyMat, uX, 5.75, 0, 'unite');
    // Rooftop terrace sculptural elements
    addPart(new THREE.BoxGeometry(2.2, 1.6, 2.2), uniteAccentMat, uX, 10.15, -3.5, 'unite'); // Ventilation stack
    addPart(new THREE.BoxGeometry(3.2, 1.2, 4.0), uniteAccentMat, uX, 9.95, 2.6, 'unite');  // Roof gymnasium/solarium

    scene.add(massGroup);

    function fitCameraToOverallView() {
        if (!massGroup || !container) return;
        const box = new THREE.Box3().setFromObject(massGroup);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const fovRad = THREE.MathUtils.degToRad(camera.fov);
        const aspect = Math.max(container.clientWidth / Math.max(container.clientHeight, 1), 0.5);
        const fitHeightDist = (size.y / 2) / Math.tan(fovRad / 2);
        const fitWidthDist = (size.x / 2) / (Math.tan(fovRad / 2) * aspect);
        const dist = Math.max(fitHeightDist, fitWidthDist) * 1.25 + size.z * 0.45;

        camera.position.set(center.x + dist * 0.12, center.y + dist * 0.46, center.z + dist);
        controls.target.copy(center);
        controls.update();
    }

    fitCameraToOverallView();

    // Resize Handler
    window.addEventListener('resize', () => {
        if (!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    // Animate Loop
    function animate() {
        requestAnimationFrame(animate);
        if (isRotating && massGroup) {
            massGroup.rotation.y += 0.005;
        }
        controls.update();
        renderer.render(scene, camera);
    }
    animate();

    // Button Events
    document.getElementById('btn-mode-wire').addEventListener('click', function() {
        isWireframe = !isWireframe;
        this.classList.toggle('active', isWireframe);
        massGroup.children.forEach(mesh => {
            mesh.material.wireframe = isWireframe;
        });
    });

    document.getElementById('btn-mode-rotate').addEventListener('click', function() {
        isRotating = !isRotating;
        this.classList.toggle('active', isRotating);
        this.innerText = isRotating ? 'Auto Rotate OFF' : 'Auto Rotate ON';
    });

    document.getElementById('btn-mode-reset').addEventListener('click', function() {
        if (massGroup) massGroup.rotation.y = 0;
        fitCameraToOverallView();
        resetMassHighlight();
    });

    // Check if user has a custom gltf/glb file in models/ folder
    loadStaticGltfIfExists('models/building.glb');
}

// 4-1. GLTF / GLB Loader Logic
const gltfLoader = new THREE.GLTFLoader();

function loadStaticGltfIfExists(modelUrl) {
    gltfLoader.load(
        modelUrl,
        function (gltf) {
            console.log('Custom GLTF model loaded successfully:', modelUrl);
            applyLoadedModel(gltf.scene, '사용자 로컬 3D 모델 (building.glb)');
        },
        undefined,
        function (error) {
            // File doesn't exist yet, smoothly fallback to default conceptual mass
            console.log('No local models/building.glb found. Using procedural mass.');
        }
    );
}

function handleModelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    gltfLoader.load(
        fileUrl,
        function (gltf) {
            applyLoadedModel(gltf.scene, file.name);
            URL.revokeObjectURL(fileUrl);
        },
        function (xhr) {
            document.getElementById('anno-title').innerText = `3D 모델 로딩 중... (${Math.round((xhr.loaded / xhr.total) * 100)}%)`;
        },
        function (err) {
            console.error('GLTF Load Error:', err);
            alert('.glb 또는 .gltf 모델을 파싱하는 중 오류가 발생했습니다. 올바른 3D 파일인지 확인해주세요.');
        }
    );
}

function applyLoadedModel(modelScene, modelName) {
    if (massGroup) {
        scene.remove(massGroup);
    }

    // Auto-center and normalize scale for user model
    const box = new THREE.Box3().setFromObject(modelScene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = maxDim > 0 ? (20 / maxDim) : 1;
    modelScene.scale.set(scale, scale, scale);

    // Center pivot
    modelScene.position.x = -center.x * scale;
    modelScene.position.y = -box.min.y * scale; // Sit on ground grid
    modelScene.position.z = -center.z * scale;

    massGroup = new THREE.Group();
    massGroup.add(modelScene);
    scene.add(massGroup);

    function fitCameraToOverallView() {
        if (!massGroup || !container) return;
        const box = new THREE.Box3().setFromObject(massGroup);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const fovRad = THREE.MathUtils.degToRad(camera.fov);
        const aspect = Math.max(container.clientWidth / Math.max(container.clientHeight, 1), 0.5);
        const fitHeightDist = (size.y / 2) / Math.tan(fovRad / 2);
        const fitWidthDist = (size.x / 2) / (Math.tan(fovRad / 2) * aspect);
        const dist = Math.max(fitHeightDist, fitWidthDist) * 1.25 + size.z * 0.45;

        camera.position.set(center.x + dist * 0.12, center.y + dist * 0.46, center.z + dist);
        controls.target.copy(center);
        controls.update();
    }

    fitCameraToOverallView();

    // Fit camera view
    camera.position.set(25, 20, 30);
    controls.target.set(0, 8, 0);

    document.getElementById('anno-title').innerText = `로드 완료: ${modelName}`;
    document.getElementById('anno-desc').innerText = `학생의 실제 3D 모델이 뷰어에 성공적으로 적용되었습니다. 마우스 드래그로 회전하거나 확대/축소하여 자유롭게 검토하세요.`;
}

// 3D Mass Highlight & Spatial Description (Horizontal Comparative Works)
const partAnnotations = {
    church: {
        title: "빛의 교회 (Church of the Light - 안도 타다오)",
        desc: "1:1:3 비례의 순수 노출 콘크리트 박스, 정면 제단 벽체의 십자가 빛의 틈, 그리고 15° 사선으로 관통하는 자립형 벽체가 만들어내는 절제된 공간입니다."
    },
    fallingwater: {
        title: "낙수장 (Fallingwater - 프랭크 로이드 라이트)",
        desc: "계곡 수직 석재 코어를 중심으로 사방으로 대담하게 뻗어 나가는 수평 콘크리트 캔틸레버 테라스가 폭포 및 자연 지형과 유기적으로 결합합니다."
    },
    unite: {
        title: "유니테 다비타시옹 (Unité d'Habitation - 르 코르뷔지에)",
        desc: "거대한 필로티 기둥 위에 들어 올려진 직육면체 주거 매스와 옥상 정원의 조형적 환기탑이 어우러진 근대 집합주거의 원형입니다."
    }
};

function highlightPart(partName) {
    if (!massGroup) return;

    document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget?.classList.add('active');

    massGroup.children.forEach(mesh => {
        if (mesh.name === partName) {
            mesh.material = new THREE.MeshStandardMaterial({
                color: 0x5eead4,
                roughness: 0.2,
                metalness: 0.3,
                emissive: 0x134e4a,
                wireframe: isWireframe
            });
        } else {
            mesh.material = new THREE.MeshStandardMaterial({
                color: 0x475569,
                roughness: 0.6,
                transparent: true,
                opacity: 0.35,
                wireframe: isWireframe
            });
        }
    });

    const info = partAnnotations[partName];
    if (info) {
        document.getElementById('anno-title').innerText = info.title;
        document.getElementById('anno-desc').innerText = info.desc;
    }
}

function resetMassHighlight(btnEl) {
    if (!massGroup) return;
    document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));
    if (btnEl) {
        btnEl.classList.add('active');
    } else {
        document.querySelector('.part-btn')?.classList.add('active');
    }

    massGroup.children.forEach(mesh => {
        if (mesh.userData.defaultMaterial) {
            mesh.material = mesh.userData.defaultMaterial;
        }
        mesh.material.wireframe = isWireframe;
    });

    document.getElementById('anno-title').innerText = "3대 건축물 수평 매스 비교 (Overall View)";
    document.getElementById('anno-desc').innerText = "빛의 교회(절제된 콘크리트 박스), 낙수장(수평 캔틸레버), 유니테 다비타시옹(필로티 수직 도시)을 수평 배치해 각 건축의 비례와 구조적 특징을 한눈에 비교합니다.";
}

// --- 4. Audience-Tailored 30-Sec Briefing Logic ---
const briefingData = {
    concept: {
        tag: "LIGHT, PROPORTION & SPATIAL ESSENCE",
        title: "빛의 교회와 비례의 질서에서 배운 '절제된 공간의 힘'과 실무 적용",
        bullets: [
            "【학습한 내용】 안도 타다오의 빛의 교회를 탐구하며 장식적인 요소를 덜어내고, 1:1:3의 순수한 비례와 최소한의 개구부(빛의 틈)만으로 공간의 깊이를 만드는 원리를 익혔습니다.",
            "【공간적 통찰】 15° 사선 벽체가 시선과 동선을 전환시키듯, 물리적 벽의 배치 하나가 사용자의 심리적 몰입감과 공간의 위계를 결정한다는 점을 체득했습니다.",
            "【실무 확장성】 실제 실무에서는 과도한 마감재나 인위적 조명 비용을 줄이면서도, 자연광 유입 각도와 창의 비례 계획만으로 쾌적하고 기억에 남는 상업·문화·주거 공간을 제안할 수 있습니다."
        ]
    },
    urban: {
        tag: "COMMUNITY, FLOW & URBAN CONTEXT",
        title: "유니테 다비타시옹에서 배운 '삶을 담는 입체 동선'과 실무 활용",
        bullets: [
            "【학습한 내용】 르 코르뷔지에의 유니테 다비타시옹을 통해 필로티로 지면을 비워 도시와 연결하고, 건물 내부에 가로(Street)와 옥상 공공시설을 통합하는 집합주거 원리를 학습했습니다.",
            "【공간적 통찰】 주거 공간은 독립된 단위의 단순 반복이 아니라, 이웃과 우연히 마주치고 일상의 흐름이 자연스럽게 이어지는 완충 공간의 설계가 핵심임을 이해했습니다.",
            "【실무 확장성】 향후 도심 고밀도 복합시설이나 공동주택 실무에서 1층 보행 공공성 확보, 공용부 동선 최적화, 입주민 커뮤니티 활성화 계획에 실용적으로 반영할 수 있습니다."
        ]
    },
    structure: {
        tag: "NATURE, MATERIALITY & STRUCTURE",
        title: "낙수장의 유기적 구조와 재료의 물성이 실무 설계에 주는 해법",
        bullets: [
            "【학습한 내용】 프랭크 로이드 라이트의 낙수장을 분석하며 대지 지형을 억지로 깎지 않고 자연석과 콘크리트 캔틸레버 구조가 지형과 일체화되는 유기적 건축을 학습했습니다.",
            "【공간적 통찰】 노출 콘크리트, 자연석, 목재 등 재료 본연의 물성을 살릴 때 구조적 합리성과 미학적 완성도가 동시에 높아진다는 점을 배웠습니다.",
            "【실무 확장성】 경사지나 까다로운 대지 조건의 실무 프로젝트에서도 토목 공사비와 환경 훼손을 줄이면서, 구조 안전성과 장기 유지보수성까지 고려한 현실적인 대안을 도출할 수 있습니다."
        ]
    },
    computational: {
        tag: "DIGITAL WORKFLOW & PRACTICAL DESIGN",
        title: "거장들의 공간 원리를 디지털 툴로 검증하고 실무 협업에 연결하기",
        bullets: [
            "【학습한 내용】 빛의 유입(일조), 매스 비례, 구조 캔틸레버 같은 추상적 개념을 Rhino·Grasshopper·Ladybug 등 디지털 분석 도구로 수치화하고 검증하는 훈련을 해왔습니다.",
            "【실무 연결성】 설계 초기 단계에서 3D 매스 스터디와 일사·일조 시뮬레이션을 병행하면, 디자인 의도가 시공 단계에서 훼손되지 않도록 설득력 있는 근거 자료를 제시할 수 있습니다.",
            "【더 넓은 시야】 건축주·구조기술자·시공사와 3D 모델 및 웹 기반 뷰어로 즉각 소통하며, 미적 감각과 시공 가능성·경제성을 균형 있게 조율하는 실무형 건축가로 성장하고자 합니다."
        ]
    }
};

function switchBriefing(type) {
    document.querySelectorAll('.r-tab').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget?.classList.add('active');

    const data = briefingData[type];
    if (!data) return;

    const display = document.getElementById('briefing-display');
    display.innerHTML = `
        <div class="briefing-box">
            <span class="briefing-tag">${data.tag}</span>
            <h4 class="briefing-heading">${data.title}</h4>
            <ul class="briefing-list">
                ${data.bullets.map(b => `<li><span class="bullet-dot">▸</span> <span>${b}</span></li>`).join('')}
            </ul>
        </div>
    `;
}

// ==========================================================================
// 🤖 5. Floating AI Docent Chatbot Logic (하이브리드: 룰베이스 B + Gemini A)
// ==========================================================================

let userGeminiApiKey = localStorage.getItem('archi_gemini_key') || '';

// 5-1. 시나리오 룰베이스 답변 데이터베이스 (옵션 B: 키 없이 100% 동작)
const scenarioResponses = [
    {
        keywords: ["채광", "빛", "미술관", "void", "보이드", "비움", "창", "자연광"],
        answer: "비움의 미술관(The Void Gallery)은 상부 탑라이트(Top-light)와 침상형 중정(Sunken Courtyard)을 통해 직사광 대신 부드러운 산란광을 내부로 끌어들이도록 계획했습니다. 시간의 흐름에 따라 변화하는 빛의 궤적 자체가 전시의 일부가 되는 현상학적 공간입니다."
    },
    {
        keywords: ["캔틸레버", "구조", "트러스", "기단", "지탱", "버티", "역학"],
        answer: "캔틸레버 타워는 하부 기단에서 4.5m 돌출되어 있습니다. 상부의 하중은 고장력 강재 트러스(Steel Truss)와 중심부 철근콘크리트 전단벽 코어가 일체화되어 지지하며, 돌출부 하부에는 시민들이 비를 피하거나 휴식할 수 있는 그늘진 필로티 진입 공간이 형성됩니다."
    },
    {
        keywords: ["친환경", "재료", "탄소", "목구조", "코르텐", "외장", "에너지"],
        answer: "지속가능성을 고려하여 두 가지 핵심 재료를 적용했습니다. 첫째, 자연 산화 피막으로 별도 화학 도장이 필요 없는 내후성 강판(Corten Steel), 둘째, 탄소 고정 효과가 뛰어난 중목구조(Glulam)와 삼나무 탄화목입니다. 자연 환기 아트리움과 결합하여 연간 냉난방 부하를 약 18% 절감하도록 설계했습니다."
    },
    {
        keywords: ["연락처", "이메일", "인스타", "sns", "커피챗", "문의", "메일", "전화"],
        answer: "김진우 학생의 작업에 관심을 가져주셔서 감사합니다! 📧 이메일: arch.jinwoo@example.ac.kr | 📸 인스타그램: @arch_jinwoo 로 연락 주시면 상세한 포트폴리오 질의응답이나 커피챗이 가능합니다."
    }
];

// 5-2. 챗봇 열기/닫기 토글
function toggleChatbot() {
    const windowEl = document.getElementById('chatbot-window');
    windowEl.classList.toggle('open');
    if (windowEl.classList.contains('open')) {
        document.getElementById('chatbot-input').focus();
    }
}

// 5-3. 추천 질문 칩 클릭 시 질문 자동 전송
function askChip(questionText) {
    appendChatMessage('user', questionText);
    processChatQuery(questionText);
}

// 5-4. 입력창 Submit 이벤트
function handleChatSubmit(e) {
    e.preventDefault();
    const inputEl = document.getElementById('chatbot-input');
    const text = inputEl.value.trim();
    if (!text) return;

    inputEl.value = '';
    appendChatMessage('user', text);
    processChatQuery(text);
}

// 5-5. 메시지 화면 렌더링
function appendChatMessage(role, text) {
    const messagesWrap = document.getElementById('chatbot-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `cb-msg ${role}`;
    
    const bubble = document.createElement('div');
    bubble.className = 'cb-msg-bubble';
    bubble.innerHTML = text.replace(/\n/g, '<br>');

    msgDiv.appendChild(bubble);
    messagesWrap.appendChild(msgDiv);
    messagesWrap.scrollTop = messagesWrap.scrollHeight;
    return bubble;
}

// 5-6. 답변 처리 로직 (옵션 A Gemini API 또는 옵션 B 룰베이스)
async function processChatQuery(userQuery) {
    // 1) 옵션 A: Gemini API 키가 등록되어 있는 경우
    if (userGeminiApiKey) {
        const loadingBubble = appendChatMessage('bot', 'AI 도슨트가 생각 중입니다... 💭');
        try {
            const aiAnswer = await fetchGeminiAnswer(userQuery);
            loadingBubble.innerHTML = aiAnswer.replace(/\n/g, '<br>');
        } catch (err) {
            console.error('Gemini API Error:', err);
            loadingBubble.innerHTML = `⚠️ Gemini API 응답 중 오류가 발생했습니다.<br><small style="color:var(--text-muted);">${err.message}</small><br>상단 ⚙️ 설정에서 API 키를 재확인하거나 룰베이스 모드를 이용해주세요.`;
        }
        return;
    }

    // 2) 옵션 B: 룰베이스 시나리오 매칭 (키 없이 100% 안전)
    const lowerQuery = userQuery.toLowerCase();
    const matched = scenarioResponses.find(item => 
        item.keywords.some(k => lowerQuery.includes(k.toLowerCase()))
    );

    const botResponse = matched 
        ? matched.answer 
        : `좋은 질문 감사합니다! 😊<br><br>현재 <strong>[룰베이스 모드]</strong>로 운영 중입니다. 하단 추천 질문 칩(채광 원리, 캔틸레버 구조, 친환경 재료, 연락처)을 클릭하시면 정확한 해설을 확인하실 수 있습니다.<br><br><small style="color:var(--text-muted);">※ 상단 ⚙️ 아이콘에서 Google Gemini API 키를 등록하시면 자유로운 실시간 AI 대화가 활성화됩니다.</small>`;

    // 타이핑 지연 효과 (실제 응답 느낌 부여)
    const bubble = appendChatMessage('bot', '...');
    setTimeout(() => {
        bubble.innerHTML = botResponse;
        const messagesWrap = document.getElementById('chatbot-messages');
        messagesWrap.scrollTop = messagesWrap.scrollHeight;
    }, 350);
}

// 5-7. Google Gemini REST API 호출기 (자동 모델 탐색 및 스마트 폴백 내장)
// 💡 Auto-Context Injection: 학생이 입력한 projectsData 및 프로필 데이터를 AI에게 자동 주입
function buildArchitectureContext() {
    const studentName = document.querySelector('.f-name')?.innerText?.trim() || '건축학도';
    const heroTitle = document.querySelector('.hero-title')?.innerText?.replace(/\n/g, ' ') || '';
    const heroDesc = document.querySelector('.hero-desc')?.innerText?.trim() || '';

    const projectsSummary = projectsData.map((p, idx) => `
[프로젝트 ${idx + 1}: ${p.title}]
- 분야/학기: ${p.category} (${p.year})
- 대지 위치: ${p.location}
- 규모/연면적: ${p.area}
- 구조 및 주재료: ${p.structure}
- 설계 개념(Design Statement): ${p.concept}
`).join('\n');

    const partsSummary = Object.entries(partAnnotations || {}).map(([key, val]) => `
• ${val.title}: ${val.desc}`).join('');

    return {
        studentName,
        text: `
[학생 프로필]
- 작성자: ${studentName}
- 설계 철학 및 소개: ${heroTitle} / ${heroDesc}

[등록된 프로젝트 상세 데이터]
${projectsSummary}

[3D 매싱 공간 조닝 설명]
${partsSummary}
`
    };
}

async function resolveWorkingEndpoint(apiKey) {
    let cached = localStorage.getItem('archi_gemini_endpoint');
    if (cached) return cached;

    // 1) ListModels API를 통해 현재 키가 지원하는 최적 모델(3.5 lite 등) 동적 탐색
    try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        if (res.ok) {
            const data = await res.json();
            const genModels = (data.models || []).filter(m => 
                m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')
            );
            // 3.5 lite, flash-lite, 2.0-flash 순서로 가볍고 빠른 모델 우선 선택
            const preferred = genModels.find(m => m.name.includes('3.5') && m.name.includes('lite'))
                           || genModels.find(m => m.name.includes('flash-lite'))
                           || genModels.find(m => m.name.includes('2.0-flash-lite'))
                           || genModels.find(m => m.name.includes('2.0-flash'))
                           || genModels.find(m => m.name.includes('flash'))
                           || genModels[0];
            if (preferred) {
                const endpoint = `https://generativelanguage.googleapis.com/v1beta/${preferred.name}:generateContent`;
                localStorage.setItem('archi_gemini_endpoint', endpoint);
                console.log('[Gemini] Optimal model detected:', preferred.name);
                return endpoint;
            }
        }
    } catch (e) {
        console.warn('[Gemini] ListModels query skipped:', e);
    }

    return "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent";
}

async function fetchGeminiAnswer(prompt) {
    // 💡 학생이 입력한 projectsData를 실시간으로 추출하여 프롬프트 컨텍스트에 자동 결합
    const ctx = buildArchitectureContext();
    const systemInstruction = `
당신은 건축학도 '${ctx.studentName}'의 포트폴리오를 대변하는 친절하고 전문적인 'AI 건축 도슨트'입니다.
다음은 학생이 웹사이트에 직접 등록한 공식 설계 데이터와 프로젝트 정보입니다:

${ctx.text}

[지침]:
1. 방문자의 질문에 대해 위 등록된 프로젝트 데이터 및 3D 매싱 정보를 최우선 근거로 활용하여 전문적이면서도 알기 쉽게 설명하세요.
2. 등록되지 않은 허위 사실을 지어내지 마시고, 데이터에 있는 실제 대지, 구조, 설계 의도(Concept)를 인용하세요.
3. 3~4문장 이내의 친절하고 명확한 한국어로 정중하게(해요체) 답변하세요.
`;

    const requestBody = {
        contents: [
            {
                role: "user",
                parts: [
                    { text: `${systemInstruction}\n\n[방문자 질문]: ${prompt}` }
                ]
            }
        ]
    };

    // 지원 모델 후보군 (Gemini 3.5 Lite / Flash-Lite / 2.0 Flash 계열 우선 순회)
    const candidates = [
        localStorage.getItem('archi_gemini_endpoint'),
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent"
    ].filter(Boolean);

    const uniqueCandidates = [...new Set(candidates)];
    let lastError = null;

    for (const baseEndpoint of uniqueCandidates) {
        try {
            const url = `${baseEndpoint}?key=${userGeminiApiKey}`;
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestBody)
            });

            if (res.ok) {
                const data = await res.json();
                if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
                    localStorage.setItem('archi_gemini_endpoint', baseEndpoint);
                    return data.candidates[0].content.parts[0].text;
                }
            } else {
                const errJson = await res.json().catch(() => ({}));
                lastError = new Error(errJson.error?.message || `HTTP ${res.status}`);
                // 404(모델 미지원) 또는 지원 중단된 구버전 모델일 경우 다음 최신 모델 시도
                if (res.status === 404 || errJson.error?.message?.includes('not found') || errJson.error?.message?.includes('not supported')) {
                    continue;
                } else {
                    throw lastError;
                }
            }
        } catch (err) {
            lastError = err;
            if (err.message?.includes('not found') || err.message?.includes('not supported') || err.message?.includes('404')) {
                continue;
            }
            throw err;
        }
    }

    throw lastError || new Error("지원되는 Gemini 모델을 찾을 수 없습니다.");
}

// 5-8. API 설정 오버레이 제어
function openChatConfig() {
    document.getElementById('cfg-gemini-key').value = userGeminiApiKey;
    document.getElementById('cb-config-overlay').classList.add('show');
}

function closeChatConfig() {
    document.getElementById('cb-config-overlay').classList.remove('show');
}

async function saveApiKey() {
    const key = document.getElementById('cfg-gemini-key').value.trim();
    if (!key) {
        alert('API Key를 입력해주세요. 키가 없으시면 [룰베이스 모드로 초기화]를 선택하세요.');
        return;
    }
    userGeminiApiKey = key;
    localStorage.setItem('archi_gemini_key', key);
    localStorage.removeItem('archi_gemini_endpoint');
    
    // 키 유효성 및 최적 모델 사전 검색
    await resolveWorkingEndpoint(key);
    
    updateModeBadge();
    closeChatConfig();
    appendChatMessage('bot', '✨ <strong>Gemini AI 연동 완료!</strong><br>이제 자유롭게 무엇이든 질문해 보세요. 포트폴리오 도슨트가 실시간으로 분석하여 답해드립니다.');
}

function resetToRuleMode() {
    userGeminiApiKey = '';
    localStorage.removeItem('archi_gemini_key');
    localStorage.removeItem('archi_gemini_endpoint');
    document.getElementById('cfg-gemini-key').value = '';
    updateModeBadge();
    closeChatConfig();
    appendChatMessage('bot', '🔄 <strong>룰베이스 모드로 전환되었습니다.</strong><br>API 키 없이도 주요 추천 질문 칩에 대한 사전 검증된 설계 해설을 언제든 확인하실 수 있습니다.');
}

function updateModeBadge() {
    const badge = document.getElementById('cb-mode-badge');
    if (!badge) return;
    if (userGeminiApiKey) {
        badge.className = 'cb-status ai-mode';
        badge.innerText = '✨ Gemini AI 모드';
    } else {
        badge.className = 'cb-status rule-mode';
        badge.innerText = '🟢 룰베이스 모드';
    }
}

// Init everything once DOM is ready
window.addEventListener('DOMContentLoaded', () => {
    initThreeViewer();
    switchBriefing('concept');
    updateModeBadge();
});
