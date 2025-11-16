class MonsterFabric {
    
    createMonsterType1(name, life) {
        return new Monster(name, life, "pink", "./img/monster1.png");
    }

    createMonsterType2(name, life) {
        return new Monster(name, life, "yellow", "./img/monster2.png");
    }

    createMonsterType3(name, life) {
        return new Monster(name, life, "red", "./img/monster3.png");
    }

    createMonsterType4(name, life) {
        return new Monster(name, life, "orange", "./img/monster4.png");
    }

}