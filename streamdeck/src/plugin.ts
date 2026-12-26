import streamDeck from "@elgato/streamdeck";
import {
	CustomAction,
	DevAction,
	DoorAction,
	StopBrakeAction,
	EngineAction,
	GearAction,
	HandbrakeAction,
	HornAction,
	IndicatorAction,
	InfoAction,
	InteriorLightAction,
	LightsAction,
	PauseAction,
	ViewAction,
} from "./actions.js";
import { game } from "./game.js";

streamDeck.logger.setLevel("info");

const actions = [
	new DoorAction(),
	new DevAction(),
	new StopBrakeAction(),
	new IndicatorAction(),
	new LightsAction(),
	new HandbrakeAction(),
	new EngineAction(),
	new GearAction(),
	new HornAction(),
	new InteriorLightAction(),
	new ViewAction(),
	new PauseAction(),
	new CustomAction(),
	new InfoAction(),
];
for (const a of actions) streamDeck.actions.registerAction(a);

// Un seul abonnement pour toutes les actions : Node avertit au-delà de 10 par événement.
game.on("update", () => {
	for (const a of actions) a.redraw();
});

game.start();
streamDeck.connect();
