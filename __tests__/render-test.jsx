import React from 'react';
import { create } from 'react-test-renderer';
import ReactVote from '../src/ReactVote';

const elements = (tree, id) => tree.root.findAll(node => typeof node.type === 'string' && node.props.id === id);

describe('<ReactVote />', () => {
  it('should render creation-view', () => {
    const wrapper = create(<ReactVote />);
    expect(elements(wrapper, 'creation-view').length).toEqual(1);
  });

  it('should not render vote-view', () => {
    const wrapper = create(<ReactVote />);
    expect(elements(wrapper, 'vote-view').length).toEqual(0);
  });

  it('should render vote-view', () => {
    const wrapper = create(<ReactVote
      data={{
        title: 'Ongoing Vote with Custom Text',
        items: [{ title: 'a', count: 5 }, { title: 'b', count: 3 }],
        closed: false,
      }}
    />);
    expect(elements(wrapper, 'vote-view').length).toEqual(1);
  });

  it('should not render creation-view', () => {
    const wrapper = create(<ReactVote
      data={{
        title: 'Ongoing Vote with Custom Text',
        items: [{ title: 'a', count: 5 }, { title: 'b', count: 3 }],
        closed: false,
      }}
    />);
    expect(elements(wrapper, 'creation-view').length).toEqual(0);
  });
});
