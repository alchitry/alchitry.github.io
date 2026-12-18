const animations = new WeakMap();

document.addEventListener('click', event => {
    const summary = event.target.closest('.pinout-details > summary');
    if (!summary) {
        return;
    }

    const details = summary.parentElement;
    const currentAnimation = animations.get(details);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (currentAnimation) {
            currentAnimation.animation.cancel();
            details.open = currentAnimation.opening;
            details.style.height = '';
            animations.delete(details);
        }
        return;
    }

    event.preventDefault();

    const opening = currentAnimation ? !currentAnimation.opening : !details.open;
    const currentHeight = details.getBoundingClientRect().height;

    details.style.height = `${currentHeight}px`;
    details.getAnimations().forEach(animation => animation.cancel());

    let targetHeight;
    if (opening) {
        details.open = true;
        details.style.height = 'auto';
        targetHeight = details.getBoundingClientRect().height;
    } else {
        const styles = getComputedStyle(details);
        targetHeight = summary.offsetHeight
            + parseFloat(styles.paddingTop)
            + parseFloat(styles.paddingBottom)
            + parseFloat(styles.borderTopWidth)
            + parseFloat(styles.borderBottomWidth);
    }

    details.style.height = `${currentHeight}px`;

    const animation = details.animate(
        [{ height: `${currentHeight}px` }, { height: `${targetHeight}px` }],
        { duration: 250, easing: 'ease', fill: 'forwards' }
    );
    const state = { animation, opening };
    animations.set(details, state);

    animation.onfinish = () => {
        if (animations.get(details) !== state) {
            return;
        }

        details.open = opening;
        details.style.height = '';
        animation.cancel();
        animations.delete(details);
    };
});