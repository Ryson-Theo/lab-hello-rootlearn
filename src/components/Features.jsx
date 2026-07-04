import React from 'react';
import FeatureCard from './FeatureCard';

const Features = () => {
  const featuresData = [
    {
      icon: 'https://imgur.com/H2L3ohY.png',
      title: 'Declarative',
      description: 'React makes it painless to create interactive UIs.',
    },
    {
      icon: 'https://imgur.com/IHW1mFB.png',
      title: 'Components',
      description: 'Build encapsulated components that manage their state.',
    },
    {
      icon: 'https://imgur.com/LtUDB9y.png',
      title: 'Single-Way',
      description: 'A set of immutable values are passed to the component’s.',
    },
    {
      icon: 'https://imgur.com/agN6R4Y.png',
      title: 'JSX',
      description: 'Statically-typed, designed to run on modern browsers.',
    },
  ];

  return (
    <section className="features-container">
      {featuresData.map((feature, index) => (
        <FeatureCard
          key={index}
          icon={feature.icon}
          title={feature.title}
          description={feature.description}
        />
      ))}
    </section>
  );
};

export default Features;