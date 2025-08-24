import React from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { useSubscribe } from 'meteor/react-meteor-data';
import { PreviewsCollection } from '../api/PreviewsCollection';
import { Preview, PreviewProps } from './Preview';

export const App = () => {
  const isLoading = useSubscribe('previews');
  const previews = useTracker(() => PreviewsCollection.find({}).fetch()) as PreviewProps[];

  if (isLoading()) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>Mon Suivi</h1>
      <ul>
        {previews.length === 0 ? (
          <li>No previews found</li>
        ) : (
          previews.map(preview => <Preview key={ preview._id } preview={ preview }/>) 
        )}
      </ul>
    </div>
  );
};