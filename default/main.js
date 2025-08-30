"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loop = exports.Main = void 0;
const role_harvester_1 = require("./role.harvester");
const role_upgrader_1 = require("./role.upgrader");
const createCreeps_1 = require("./createCreeps");
class Main {
    loop() {
        createCreeps_1.creepCreater.run();
        for (const name in Game.creeps) {
            const creep = Game.creeps[name];
            if (creep.memory.role === "harvester") {
                role_harvester_1.roleHarvester.run(creep);
            }
            if (creep.memory.role === "upgrader") {
                role_upgrader_1.roleUpgrader.run(creep);
            }
        }
    }
}
exports.Main = Main;
const main = new Main();
exports.loop = main.loop();
