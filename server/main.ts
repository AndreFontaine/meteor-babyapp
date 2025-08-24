import { Meteor } from 'meteor/meteor';
import { BadgesCollection } from '/imports/api/BadgesCollection';
import { PreviewsCollection } from '/imports/api/PreviewsCollection';
import { PreviewProps } from '/imports/ui/Preview';
import "../imports/api/BadgesPublications";
import "../imports/api/PreviewsPublications";

const insertBadge = (badgeText: string) => BadgesCollection.insertAsync({ text: badgeText });
const insertPreview = (preview: PreviewProps) => PreviewsCollection.insertAsync(preview);

Meteor.startup(async () => {
  if (await BadgesCollection.find().countAsync() === 0) {
    [
      'First Badge',
      'Second Badge',
      'Third Badge',
      'Fourth Badge',
      'Fifth Badge',
      'Sixth Badge',
      'Seventh Badge'
    ].forEach(badge => insertBadge(badge));
  }

  if (await PreviewsCollection.find().countAsync() === 0) {
    [
      {
        title: 'Repas',
        emoji: '🍼',
        text: 'Derniere biberon',
        duration: '34 min',
        indicator: "Total aujourd\'hui"
      },
      {
        title: 'Couches',
        emoji: '💩',
        text: 'Dernier couche',
        duration: '10 min',
        indicator: "Total aujourd\'hui"
      },
      {
        title: 'Pompages',
        emoji: '🍶',
        text: 'Dernier pompage',
        duration: '15 min',
        indicator: "Total aujourd\'hui"
      },
      {
        title: 'Bains',
        emoji: '🛀',
        text: 'Dernier bain',
        duration: '20 min',
        indicator: "Total de ce mois"
      }
    ].forEach(preview => insertPreview(preview));
  }
});
