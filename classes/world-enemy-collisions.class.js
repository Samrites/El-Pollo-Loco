Object.assign(World.prototype, {
    /**
     * Checks collisions between the character and enemies.
     *
     * @returns {void}
     */
    checkEnemyCollisions() {
        this.level.enemies.forEach((enemy) => {if (!this.canEnemyDamageCharacter(enemy)) {return;} this.character.hit();this.statusBar.setPercentage(this.character.energy);});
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
        const previousBottom = this.lastCharacterBottom ??currentBottom;
        this.level.enemies.forEach((enemy) => {this.tryStompEnemy(enemy,previousBottom,currentBottom);});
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
    tryStompEnemy(
        enemy,
        previousBottom,
        currentBottom
    ) {
        if (
            !this.canStompEnemy(
                enemy,
                previousBottom,
                currentBottom
            )
        ) {
            return;
        }

        gameSounds.playEnemyHit();

        if (typeof enemy.die === "function") {
            enemy.die();
        }

        this.character.speedY = -12;
    },

    /**
     * Checks whether the character can stomp an enemy.
     *
     * @param {MovableObject} enemy Enemy object.
     * @param {number} previousBottom Previous character bottom.
     * @param {number} currentBottom Current character bottom.
     * @returns {boolean}
     */
    canStompEnemy(
        enemy,
        previousBottom,
        currentBottom
    ) {
        const characterIsFalling =
            this.character.speedY > 0;

        return Boolean(
            this.isChickenEnemy(enemy) &&
            !this.isObjectDead(enemy) &&
            characterIsFalling &&
            this.hasStompCollision(
                enemy,
                previousBottom,
                currentBottom,
                10
            )
        );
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
    hasStompCollision(
        enemy,
        previousBottom,
        currentBottom,
        earlyPixels = 0
    ) {
        return Boolean(
            this.hasHorizontalStompOverlap(
                enemy
            ) &&
            this.hasVerticalStompOverlap(
                enemy,
                previousBottom,
                currentBottom,
                earlyPixels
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
        const characterOffset = this.character.offset || {}
        ;
        const enemyOffset = enemy.offset || {}
        ;
        const characterLeft = this.character.x + (characterOffset.left || 0);
        const characterRight = this.character.x + this.character.width - (characterOffset.right || 0);
        const enemyLeft = enemy.x + (enemyOffset.left || 0);
        const enemyRight = enemy.x + enemy.width - (enemyOffset.right || 0);
        return Boolean(characterRight > enemyLeft && characterLeft < enemyRight);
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
    hasVerticalStompOverlap(
        enemy,
        previousBottom,
        currentBottom,
        earlyPixels = 0
    ) {
        const enemyOffset =
            enemy.offset || {};

        const enemyTop =
            enemy.y +
            (enemyOffset.top || 0);

        const stompTop =
            enemyTop - earlyPixels;

        const stompBottom =
            enemyTop + 30;

        const crossedEnemyTop =
            previousBottom <= stompTop &&
            currentBottom >= stompTop;

        const characterInsideStompZone =
            currentBottom >= stompTop &&
            currentBottom <= stompBottom;

        return Boolean(
            crossedEnemyTop ||
            characterInsideStompZone
        );
    },

    /**
     * Returns the bottom of the character collision box.
     *
     * @returns {number}
     */
    getCharacterBottomForStomp() {
        const bottomOffset =
            this.character.offset?.bottom || 0;

        return (
            this.character.y +
            this.character.height -
            bottomOffset
        );
    }
});
