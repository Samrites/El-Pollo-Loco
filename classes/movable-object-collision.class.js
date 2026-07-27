Object.assign(MovableObject.prototype, {
    jump() {
        this.speedY = -24;
    },

    /**
     * Checks whether this object collides with another object.
     *
     * @param {MovableObject} object Collision target.
     * @returns {boolean}
     */
    isColliding(object) {
        if (!object) {return false;}
        const ownBox = this.getCollisionBox();
        const targetBox = object.getCollisionBox ?object.getCollisionBox():this.createDefaultCollisionBox(object);
        return (ownBox.right > targetBox.left && ownBox.left < targetBox.right && ownBox.bottom > targetBox.top && ownBox.top < targetBox.bottom);
    },

    /**
     * Returns the collision box using the object's offsets.
     *
     * @returns {{
     * left:number,
     * right:number,
     * top:number,
     * bottom:number
     * }}
     */
    getCollisionBox() {
        const offset = this.getOffset();
        return {left:this.x + offset.left,right:this.x + this.width - offset.right,top:this.y + offset.top,bottom:this.y + this.height - offset.bottom}
        ;
    },

    /**
     * Creates a collision box for an object without getCollisionBox.
     *
     * @param {MovableObject} object Target object.
     * @returns {{
     * left:number,
     * right:number,
     * top:number,
     * bottom:number
     * }}
     */
    createDefaultCollisionBox(object) {
        const offset = object.offset || {top:0,right:0,bottom:0,left:0}
        ;
        return {left:object.x + offset.left,right:object.x + object.width - offset.right,top:object.y + offset.top,bottom:object.y + object.height - offset.bottom}
        ;
    },

    /**
     * Returns a complete offset object.
     *
     * @returns {{
     * top:number,
     * right:number,
     * bottom:number,
     * left:number
     * }}
     */
    getOffset() {
        return {
            top: this.offset?.top || 0,
            right: this.offset?.right || 0,
            bottom: this.offset?.bottom || 0,
            left: this.offset?.left || 0
        };
    },

    /**
     * Reduces the object's energy.
     *
     * @param {number} damage Amount of damage.
     * @returns {void}
     */
    hit(damage = 20) {
        if (this.energy <= 0) {
            return;
        }

        this.energy -= damage;
        this.energy = Math.max(0, this.energy);
        this.lastHit = Date.now();
    },

    /**
     * Checks whether the object was recently hurt.
     *
     * @returns {boolean}
     */
    isHurt() {
        const timePassed =
            Date.now() -
            this.lastHit;

        return (
            this.lastHit > 0 &&
            timePassed < 600
        );
    },

    /**
     * Checks whether the object is dead.
     *
     * @returns {boolean}
     */
    isDead() {
        return this.energy <= 0;
    },

    /**
     * Stops all stored intervals and timeouts.
     *
     * @returns {void}
     */
    stop() {
        this.clearIntervals();
        this.clearTimeouts();
    },

    /**
     * Disposes all running timers.
     *
     * @returns {void}
     */
    dispose() {
        this.stop();
    }
});
