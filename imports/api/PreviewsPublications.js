import { Meteor } from "meteor/meteor";
import { PreviewsCollection } from "./PreviewsCollection";

Meteor.publish("previews", () => {
  return PreviewsCollection.find();
});