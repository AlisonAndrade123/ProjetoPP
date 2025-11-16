class Game {

    static mySelf;

    #monsterSlot1 = document.getElementById("enemyFace1");
    #monsterSlot2 = document.getElementById("enemyFace2");
    #monsterSlot3 = document.getElementById("enemyFace3");
    #monsterSlot4 = document.getElementById("enemyFace4");

    #monsterLifeBar1 = document.getElementById("enemyLifeBar1");
    #monsterLifeBar2 = document.getElementById("enemyLifeBar2");
    #monsterLifeBar3 = document.getElementById("enemyLifeBar3");
    #monsterLifeBar4 = document.getElementById("enemyLifeBar4");

    constructor() {
        Player.Instance().addObserver(SoundManager.Instance(new Audio("./audio/scream.mp3"), new Audio("./audio/die.mp3")));
        Player.Instance().addObserver(InterfaceManager.Instance(document.getElementById("lifeBar"), document.getElementById("playerFace")));
    }

    static Instance() {

        if(Game.mySelf === undefined) {
            Game.mySelf = new Game();
        }

        return Game.mySelf;

    }

    attackPlayer(damage) {
        Player.Instance().takeDamage(damage);
    }

    showMonsters() {

        let monsterFabric = new MonsterFabric();

        this.configureMonsterSlot(1, monsterFabric.createMonsterType1("Boris", 100));
        this.configureMonsterSlot(2, monsterFabric.createMonsterType2("Sonso", 200));
        this.configureMonsterSlot(3, monsterFabric.createMonsterType3("Bin", 300));
        this.configureMonsterSlot(4, monsterFabric.createMonsterType4("Borrado", 400));

    }

    configureMonsterSlot(slotNumber, monster) {

        switch(slotNumber) {
            case 1:
                this.#monsterSlot1.src = monster.img;
                this.#monsterSlot1.title = monster.name;
                this.#monsterLifeBar1.className = monster.color;
                break;
            case 2:
                this.#monsterSlot2.src = monster.img;
                this.#monsterSlot2.title = monster.name;
                this.#monsterLifeBar2.className = monster.color;
                break;
            case 3:
                this.#monsterSlot3.src = monster.img;
                this.#monsterSlot3.title = monster.name;
                this.#monsterLifeBar3.className = monster.color;
                break;
            case 4:
                this.#monsterSlot4.src = monster.img;
                this.#monsterSlot4.title = monster.name;
                this.#monsterLifeBar4.className = monster.color;
                break;
        }

    }

}