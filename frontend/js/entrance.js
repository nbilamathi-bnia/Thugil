
import * as THREE from "three";

/* ========================================
   THUGIL - REALISTIC SILK SAREE ANIMATION
======================================== */


/* ========================================
   1. SCENE AND CAMERA
======================================== */

const canvas = document.getElementById("saree-canvas");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(

    40,

    window.innerWidth / window.innerHeight,

    0.1,

    100

);

camera.position.set(0, 0, 12);


/* ========================================
   2. WEBGL RENDERER
======================================== */

const renderer = new THREE.WebGLRenderer({

    canvas,

    alpha: true,

    antialias: true

});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.setClearColor(0x000000, 0);

renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.toneMapping = THREE.ACESFilmicToneMapping;

renderer.toneMappingExposure = 1.0;


/* ========================================
   3. SOFT REALISTIC STUDIO LIGHTING
======================================== */

const ambientLight = new THREE.AmbientLight(

    0xffffff,

    0.75

);

scene.add(ambientLight);


/* Main directional light */

const keyLight = new THREE.DirectionalLight(

    0xfff2e5,

    1.8

);

keyLight.position.set(-3, 5, 6);

scene.add(keyLight);


/* Secondary fill light */

const fillLight = new THREE.DirectionalLight(

    0xffffff,

    0.65

);

fillLight.position.set(5, -2, 4);

scene.add(fillLight);


/* Soft rear lighting */

const rimLight = new THREE.DirectionalLight(

    0xffe0bd,

    0.7

);

rimLight.position.set(0, 4, -5);

scene.add(rimLight);


/* ========================================
   4. HIGH-DENSITY SAREE GEOMETRY
======================================== */

const clothWidth = 24.0;
const clothHeight = 7.5;

const geometry = new THREE.PlaneGeometry(

    clothWidth,

    clothHeight,

    240,

    48

);

const positions = geometry.attributes.position;

positions.setUsage(THREE.DynamicDrawUsage);

const originalPositions = new Float32Array(

    positions.array

);


/* ========================================
   5. REALISTIC KANJEEVARAM TEXTURE
======================================== */

const textureLoader = new THREE.TextureLoader();
let isTextureReady = false;
let isFirstFrameRendered = false;
function notifyEntranceReady() {

    if (window.thugilEntranceReady) return;

    window.thugilEntranceReady = true;

    window.dispatchEvent(
        new Event("thugil:entrance-ready")
    );

}

const sareeTexture = textureLoader.load(

    "./assets/images/entrance/saree-realistic.png",

    () => {

        isTextureReady = true;

        console.log(
            "THUGIL — Saree texture loaded successfully."
        );

    },

    undefined,

    (error) => {

    isTextureReady = false;

    document.body.classList.add("no-webgl");

    canvas.style.display = "none";

    console.error(
        "THUGIL — Saree texture loading failed:",
        error
    );

    notifyEntranceReady();

}

);

sareeTexture.colorSpace = THREE.SRGBColorSpace;

sareeTexture.anisotropy =
    renderer.capabilities.getMaxAnisotropy();


/* ========================================
   6. REALISTIC SILK MATERIAL

   Reduced sheen and specular reflections
   to prevent white fog-like highlights.
======================================== */

const material = new THREE.MeshPhysicalMaterial({

    map: sareeTexture,

    color: 0xffffff,

    side: THREE.DoubleSide,

    roughness: 0.65,

    metalness: 0.02,

    sheen: 0.15,

    sheenColor: new THREE.Color(0x92628c),

    sheenRoughness: 0.8,

    specularIntensity: 0.15,

    anisotropy: 0.3,

    anisotropyRotation: 0,

    clearcoat: 0

});


/* ========================================
   7. CREATE THE THREE-DIMENSIONAL SAREE
======================================== */

const saree = new THREE.Mesh(

    geometry,

    material

);

scene.add(saree);

saree.rotation.z = -0.12;


/* Prevent incorrect visibility calculations
   while the cloth geometry is deforming. */

saree.frustumCulled = false;


/* ========================================
   8. APPROVED FOLD CONFIGURATION
======================================== */

const FOLD_CONFIG = {
    primaryDepth: 0.18,
    secondaryDepth: 0.04,
    edgeCurl: 0.09,
    fineWrinkle: 0.008
};

/* ========================================
   9. NATURAL FLYING SILK DEFORMATION
======================================== */

function deformCloth(time) {

    const t = time * 0.65;

    for (let i = 0; i < positions.count; i++) {

        const index = i * 3;

        const x = originalPositions[index];

        const y = originalPositions[index + 1];


        /* Normalized fabric coordinates */

        const u =
            (x + clothWidth / 2) / clothWidth;

        const v =
            (y + clothHeight / 2) / clothHeight;


        /* ====================================
           PRIMARY FLYING MOVEMENT
        ==================================== */

        const mainLift =

            Math.sin(
                u * Math.PI * 2.2 - t * 1.4
            ) * 0.85;


        const secondaryLift =

            Math.sin(
                u * Math.PI * 3.6 + t * 0.9
            ) * 0.28;


        /* ====================================
           NATURAL IRREGULAR AIRFLOW
        ==================================== */

        const wind =

            0.85 +

            Math.sin(t * 0.7) * 0.15 +

            Math.sin(t * 1.3) * 0.10;


        /* ====================================
           GRAVITY-INSPIRED FABRIC SAG
        ==================================== */

        const gravity =

            -0.30 * Math.sin(u * Math.PI);


        /* ====================================
           THREE-DIMENSIONAL FABRIC TWIST
        ==================================== */

        const twist =

            Math.sin(
                u * 5.5 - t * 1.2
            ) * 0.65;


        /* ====================================
           NATURAL VARIATION IN FOLD DEPTH
        ==================================== */

        const foldStrength =

            0.75 +

            Math.sin(
                u * 7.0 - t * 0.8
            ) * 0.25;


        /* ====================================
           PRIMARY SILK FOLDS
        ==================================== */

        const primaryFold =

            Math.sin(

                v * Math.PI * 3.0 +

                u * 4.5 -

                t * 0.7

            ) * FOLD_CONFIG.primaryDepth;


        /* ====================================
           SECONDARY SILK FOLDS
        ==================================== */

        const secondaryFold =

            Math.sin(

                v * Math.PI * 6.0 -

                u * 8.0 +

                t * 0.9

            ) * FOLD_CONFIG.secondaryDepth;


        /* ====================================
           FINE SILK WRINKLES
        ==================================== */

        const fineWrinkle =

            Math.sin(

                v * Math.PI * 10.0 +

                u * 12.0 -

                t * 1.1

            ) * FOLD_CONFIG.fineWrinkle;


        /* ====================================
           NATURAL ZARI EDGE CURLING
        ==================================== */

        const edgeFactor =

            Math.pow(

                Math.abs(v * 2 - 1),

                5

            );


        const edgeCurl =

            edgeFactor *

            Math.sin(
                u * 9.0 - t * 1.1
            ) *

            FOLD_CONFIG.edgeCurl;


        /* ====================================
           DEEP THREE-DIMENSIONAL MOVEMENT
        ==================================== */

        const largeFold =

            Math.sin(

                u * 9.0 -

                t * 1.6 +

                v * 1.8

            ) * 0.38;


        const smallFold =

            Math.sin(

                u * 17.0 +

                v * 4.0 -

                t * 1.1

            ) * 0.09;


        /* Restrained movement near zari edges */

        const edgeWeight =

            0.82 +

            0.18 * Math.sin(v * Math.PI);


        /* ====================================
           FABRIC COMPRESSION DURING FOLDING
        ==================================== */

        const compression =

            1 - 0.08 * foldStrength;


        const foldedY =

            y * compression;


        const foldedZ =

            (

                primaryFold +

                secondaryFold +

                fineWrinkle

            ) * foldStrength + edgeCurl;


        /* ====================================
           ROTATE THE FOLDED CROSS-SECTION
        ==================================== */

        const twistedY =

            foldedY * Math.cos(twist) -

            foldedZ * Math.sin(twist);


        const twistedZ =

            foldedY * Math.sin(twist) +

            foldedZ * Math.cos(twist);


        /* ====================================
           NATURAL HORIZONTAL CONTRACTION
        ==================================== */

        const contraction =

            Math.sin(u * Math.PI) *

            Math.sin(t + u * 4) *

            0.16;


        /* ====================================
           FINAL THREE-DIMENSIONAL POSITION
        ==================================== */

        positions.setXYZ(

            i,

            x + contraction,

            twistedY +

            (mainLift + secondaryLift) * wind +

            gravity,

            twistedZ +

            (largeFold + smallFold) * edgeWeight

        );

    }


    /* Update geometry */

    positions.needsUpdate = true;


    /* Recalculate surface lighting */

    geometry.computeVertexNormals();

}


/* ========================================
   10. SCROLL-DRIVEN BRAND REVEAL
======================================== */

const brand = document.querySelector(
    ".entrance-brand"
);

const hint = document.querySelector(
    ".scroll-hint"
);

let scrollProgress = 0;



function updateScroll() {

    const target = Math.max(
        0,
        Math.min(
            1,
            window.scrollY / (window.innerHeight * 1.45)
        )
    );

    scrollProgress +=
        (target - scrollProgress) * 0.08;

    const eased =
        scrollProgress *
        scrollProgress *
        (3 - 2 * scrollProgress);


    /* Visible camera dimensions */

    const visibleHeight =
        2 *
        camera.position.z *
        Math.tan(
            THREE.MathUtils.degToRad(camera.fov / 2)
        );

    const visibleWidth =
        visibleHeight * camera.aspect;


    /* Initial saree positioning */

    const initialX = -visibleWidth * 0.15;
    const initialY = 0.35;


    /* Top-left exit trajectory */

    const exitX =
        -(visibleWidth / 2 + clothWidth);

    const exitY =
        visibleHeight / 2 + clothHeight;


    /* Diagonal flying movement */

    saree.position.x =
        THREE.MathUtils.lerp(
            initialX,
            exitX,
            eased
        );

    saree.position.y =
        THREE.MathUtils.lerp(
            initialY,
            exitY,
            eased
        );


    /* Rotate towards the top-left */

    saree.rotation.z =
        -0.18 - eased * 0.35;


    /* Gradual brand reveal */

    brand.style.opacity = Math.max(
        0,
        Math.min(
            1,
            (scrollProgress - 0.30) / 0.45
        )
    );


    /* Fade scroll instruction */

    hint.style.opacity = 1 - scrollProgress;

}



/* ========================================
   11. OVERALL FLOATING MOVEMENT
======================================== */

function updateFloatingMovement(time) {

    const floatStrength =

        1 - scrollProgress;


    /* Entire saree rises and falls */

    saree.position.y +=

        Math.sin(time * 0.65) *

        0.45 *

        floatStrength;


    /* Natural forward and backward rotation */

    saree.rotation.x =

        Math.sin(time * 0.48) *

        0.18 *

        floatStrength;


    /* Natural horizontal rotation */

    saree.rotation.y =

        Math.sin(time * 0.35) *

        0.12 *

        floatStrength;


    /* Gentle diagonal floating movement */

    saree.rotation.z +=

        Math.sin(time * 0.42) *

        0.08 *

        floatStrength;

}


/* ========================================
   12. RESPONSIVE CAMERA AND RENDERER
======================================== */

function resize() {

    camera.aspect =

        window.innerWidth /

        window.innerHeight;


    camera.position.z = Math.max(

        12,

        9.5 / (

            2 *

            Math.tan(

                THREE.MathUtils.degToRad(
                    camera.fov / 2
                )

            ) *

            camera.aspect

        )

    );


    camera.updateProjectionMatrix();


    renderer.setPixelRatio(

        Math.min(window.devicePixelRatio, 2)

    );


    renderer.setSize(

        window.innerWidth,

        window.innerHeight

    );

}


window.addEventListener("resize", resize);

resize();


/* ========================================
   13. REDUCED-MOTION ACCESSIBILITY
======================================== */

const reducedMotion = window.matchMedia(

    "(prefers-reduced-motion: reduce)"

).matches;


/* ========================================
   14. MAIN ANIMATION LOOP
======================================== */

if (!reducedMotion) {

    renderer.setAnimationLoop((milliseconds) => {

        const time = milliseconds * 0.001;


        /* Generate natural fabric folds */

        deformCloth(time);


        /* Handle scroll-driven displacement */

        updateScroll();


        /* Add overall flying movement */

        updateFloatingMovement(time);


        /* Render final scene */

        renderer.render(scene, camera);
        /* Confirm the first textured frame is rendered */

if (isTextureReady && !isFirstFrameRendered) {

    isFirstFrameRendered = true;

    notifyEntranceReady();

    console.log(
        "THUGIL — First textured saree frame rendered."
    );

}

    });

} else {

    brand.style.opacity = 1;

    canvas.style.display = "none";

    hint.style.display = "none";

    notifyEntranceReady();

}


/* ========================================
   15. INITIALIZATION STATUS
======================================== */

console.log(

    "THUGIL — Realistic silk animation initialized successfully."

);

console.log(

    "THUGIL — Active fold configuration:",

    FOLD_CONFIG

);
