
function renderCatalogue() {

    const angleStep =
        (Math.PI * 2) / cards.length;

    const spacing = Math.min(
        stage.clientWidth * 0.32,
        280
    );

    cards.forEach((card, index) => {

        const angle =
            index * angleStep + rotation;

        // Normalize angle between -PI and PI
        const normalizedAngle = Math.atan2(
            Math.sin(angle),
            Math.cos(angle)
        );

        const position =
            normalizedAngle / angleStep;

        const distance = Math.abs(position);

        // Only reveal the foreground region
        const visible = distance < 1.5;

        if (!visible) {

            card.style.opacity = "0";
            card.style.visibility = "hidden";
            card.style.pointerEvents = "none";

            return;
        }

        card.style.visibility = "visible";
        card.style.pointerEvents = "auto";

        // Smoothly dissolve at the outer edges
        const opacity = Math.min(
            1,
            Math.max(0, (1.5 - distance) / 0.5)
        );

        // Horizontal carousel movement
        const x = position * spacing;

        // Centre image becomes prominent
        const prominence = Math.max(
            0,
            1 - distance
        );

        const smoothProminence =
            prominence * prominence *
            (3 - 2 * prominence);

        const lift = smoothProminence * 42;

        const scale =
            0.85 + smoothProminence * 0.30;

        const tilt = -position * 12;

        card.style.transform = `
            translate(-50%, -50%)
            translate3d(${x}px, ${-lift}px, 0)
            rotateY(${tilt}deg)
            scale(${scale})
        `;

        card.style.opacity = String(opacity);

        card.style.zIndex = String(
            Math.round(1000 - distance * 100)
        );

    });

}
