Object.assign(World.prototype, {
    /**
     * Checks collisions between the character and enemies.
     *
     * @returns {void}
     */
    checkEnemyCollisions() {
        this.level.enemies.forEach((enemy) => {
            if (this.canEnemyDamageCharacter(enemy)) {
                this.damageCharacter(enemy);
            }
        });
    },

    /**
     * Damages the character and updates its status bar.
     *
     * @param {MovableObject} enemy Colliding enemy.
     * @returns {void}
     */
    damageCharacter(enemy) {
        this.character.hit(this.getEnemyCollisionDamage(enemy));
        this.statusBar.setPercentage(this.character.energy);
    },

    /**
     * Returns the damage caused by an enemy collision.
     *
     * @param {MovableObject} enemy Colliding enemy.
     * @returns {number}
     */
    getEnemyCollisionDamage(enemy) {
        return enemy.collisionDamage || 20;
    },

    /**
     * Checks whether an enemy can damage the character.
     *
     * @param {MovableObject} enemy Enemy object.
     * @returns {boolean}
     */
    canEnemyDamageCharacter(enemy) {
        return Boolean(
            !this.isObjectDead(enemy) &&
            this.character.isColliding(enemy) &&
            !this.character.isHurt()
        );
    },

    /**
     * Checks whether the character jumps onto an enemy.
     *
     * @returns {void}
     */
    checkJumpOnEnemies() {
        const currentBottom = this.getCharacterBottomForStomp();
        const previousBottom = this.lastCharacterBottom ?? currentBottom;
        this.level.enemies.forEach((enemy) => {
            this.tryStompEnemy(enemy, previousBottom, currentBottom);
        });
        this.lastCharacterBottom = currentBottom;
    },

    /**
     * Tries to defeat an enemy by jumping onto it.
     *
     * @param {MovableObject} enemy Enemy object.
     * @param {number} previousBottom Previous character bottom.
     * @param {number} currentBottom Current character bottom.
     * @returns {void}
     */
    tryStompEnemy(enemy, previousBottom, currentBottom) {
        if (!this.canStompEnemy(enemy, previousBottom, currentBottom)) return;
        gameSounds.playEnemyHit();
        this.defeatStompedEnemy(enemy);
        this.character.speedY = -12;
    },

    /**
     * Defeats an enemy when it supports a death method.
     *
     * @param {MovableObject} enemy Enemy object.
     * @returns {void}
     */
    defeatStompedEnemy(enemy) {
        if (typeof enemy.die === "function") enemy.die();
    },

    /**
     * Checks whether the character can stomp an enemy.
     *
     * @param {MovableObject} enemy Enemy object.
     * @param {number} previousBottom Previous character bottom.
     * @param {number} currentBottom Current character bottom.
     * @returns {boolean}
     */
    canStompEnemy(enemy, previousBottom, currentBottom) {
        return Boolean(
            this.isValidStompTarget(enemy) &&
            this.character.speedY > 0 &&
            this.hasStompCollision(enemy, previousBottom, currentBottom, 10)
        );
    },

    /**
     * Checks whether an enemy is a living chicken.
     *
     * @param {MovableObject} enemy Enemy object.
     * @returns {boolean}
     */
    isValidStompTarget(enemy) {
        return this.isChickenEnemy(enemy) && !this.isObjectDead(enemy);
    },

    /**
     * Checks the complete stomp collision.
     *
     * @param {MovableObject} enemy Enemy object.
     * @param {number} previousBottom Previous character bottom.
     * @param {number} currentBottom Current character bottom.
     * @param {number} earlyPixels Additional detection area.
     * @returns {boolean}
     */
    hasStompCollision(enemy, previousBottom, currentBottom, earlyPixels = 0) {
        return Boolean(
            this.hasHorizontalStompOverlap(enemy) &&
            this.hasVerticalStompOverlap(
                enemy, previousBottom, currentBottom, earlyPixels
            )
        );
    },

    /**
     * Checks the horizontal stomp overlap.
     *
     * @param {MovableObject} enemy Enemy object.
     * @returns {boolean}
     */
    hasHorizontalStompOverlap(enemy) {
        const characterBounds = this.getHorizontalBounds(this.character);
        const enemyBounds = this.getHorizontalBounds(enemy);
        return Boolean(
            characterBounds.right > enemyBounds.left &&
            characterBounds.left < enemyBounds.right
        );
    },

    /**
     * Returns horizontal collision boundaries.
     *
     * @param {MovableObject} object Movable object.
     * @returns {{left:number,right:number}}
     */
    getHorizontalBounds(object) {
        const offset = object.offset || {};
        return {
            left: object.x + (offset.left || 0),
            right: object.x + object.width - (offset.right || 0)
        };
    },

    /**
     * Checks the vertical stomp overlap.
     *
     * @param {MovableObject} enemy Enemy object.
     * @param {number} previousBottom Previous character bottom.
     * @param {number} currentBottom Current character bottom.
     * @param {number} earlyPixels Additional detection area.
     * @returns {boolean}
     */
    hasVerticalStompOverlap(enemy, previousBottom, currentBottom, earlyPixels = 0) {
        const stompZone = this.getStompZone(enemy, earlyPixels);
        return Boolean(
            this.crossedStompTop(previousBottom, currentBottom, stompZone.top) ||
            this.isInsideStompZone(currentBottom, stompZone)
        );
    },

    /**
     * Returns the vertical stomp zone.
     *
     * @param {MovableObject} enemy Enemy object.
     * @param {number} earlyPixels Additional detection area.
     * @returns {{top:number,bottom:number}}
     */
    getStompZone(enemy, earlyPixels) {
        const enemyTop = enemy.y + (enemy.offset?.top || 0);
        return { top: enemyTop - earlyPixels, bottom: enemyTop + 30 };
    },

    /**
     * Checks whether the character crossed the stomp top.
     *
     * @param {number} previousBottom Previous character bottom.
     * @param {number} currentBottom Current character bottom.
     * @param {number} stompTop Top of the stomp zone.
     * @returns {boolean}
     */
    crossedStompTop(previousBottom, currentBottom, stompTop) {
        return previousBottom <= stompTop && currentBottom >= stompTop;
    },

    /**
     * Checks whether the character bottom is inside the stomp zone.
     *
     * @param {number} currentBottom Current character bottom.
     * @param {{top:number,bottom:number}} stompZone Stomp zone.
     * @returns {boolean}
     */
    isInsideStompZone(currentBottom, stompZone) {
        return currentBottom >= stompZone.top && currentBottom <= stompZone.bottom;
    },

    /**
     * Returns the bottom of the character collision box.
     *
     * @returns {number}
     */
    getCharacterBottomForStomp() {
        const bottomOffset = this.character.offset?.bottom || 0;
        return this.character.y + this.character.height - bottomOffset;
    }
});
