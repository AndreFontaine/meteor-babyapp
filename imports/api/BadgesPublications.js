import { Meteor } from "meteor/meteor";
import { BadgesCollection } from "./BadgesCollection";

Meteor.publish("badges", () => {
  return BadgesCollection.find();
});