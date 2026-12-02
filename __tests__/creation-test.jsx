import React from 'react';
import { create, act } from 'react-test-renderer';

import CreationView from '../src/components/CreationView';
import { reactVoteDefaultProps } from '../src/ReactVote';

const elements = (tree, id) => tree.root.findAll(node => typeof node.type === 'string' && node.props.id === id);

describe('<CreationView />', () => {
  it('should have default state', () => {
    const wrapper = create(<CreationView
      setData={() => {
      }}
      setting={false}
      styles={reactVoteDefaultProps.styles}
      text={reactVoteDefaultProps.text}
      errorMessage={reactVoteDefaultProps.errorMessage}
    />);
    expect(wrapper.getInstance().state).toEqual({
      addInput: '',
      autoCloseNumber: '',
      closeCheck: false,
      downvoteCheck: false,
      errorMessage: false,
      expansionCheck: false,
      items: [],
      multipleCheck: false,
      reasonCheck: false,
      showMessage: null,
      showTotalCheck: true,
      voteTitle: '',
    });
  });

  it('should render addInput and addButton', () => {
    const wrapper = create(<CreationView
      setData={() => {
      }}
      setting={false}
      styles={reactVoteDefaultProps.styles}
      text={reactVoteDefaultProps.text}
      errorMessage={reactVoteDefaultProps.errorMessage}
    />);
    expect([elements(wrapper, 'rvote-addinput').length, elements(wrapper, 'rvote-addbutton').length]).toEqual([1, 1]);
  });

  it('should change state when title is put', () => {
    const wrapper = create(<CreationView
      setData={() => {
      }}
      setting={false}
      styles={reactVoteDefaultProps.styles}
      text={reactVoteDefaultProps.text}
      errorMessage={reactVoteDefaultProps.errorMessage}
    />);
    const voteTitle = 'VoteTitle';
    act(() => elements(wrapper, 'rvote-titleinput')[0].props.onChange({ target: { value: voteTitle } }));
    expect(wrapper.getInstance().state.voteTitle).toEqual(voteTitle);
  });

  it('should add an item when addButton is clicked', () => {
    const wrapper = create(<CreationView
      setData={() => {
      }}
      setting={false}
      styles={reactVoteDefaultProps.styles}
      text={reactVoteDefaultProps.text}
      errorMessage={reactVoteDefaultProps.errorMessage}
    />);

    const itemTitle = 'ItemTitle';
    act(() => elements(wrapper, 'rvote-addinput')[0].props.onChange({ target: { value: itemTitle } }));
    act(() => elements(wrapper, 'rvote-addbutton')[0].props.onClick(1));
    expect(wrapper.getInstance().state.items[0].title).toEqual(itemTitle);
  });

  it('should add multiple items', () => {
    const wrapper = create(<CreationView
      setData={() => {
      }}
      setting={false}
      styles={reactVoteDefaultProps.styles}
      text={reactVoteDefaultProps.text}
      errorMessage={reactVoteDefaultProps.errorMessage}
    />);

    const itemTitle = 'ItemTitle';
    act(() => elements(wrapper, 'rvote-addinput')[0].props.onChange({ target: { value: itemTitle + 1 } }));
    act(() => elements(wrapper, 'rvote-addbutton')[0].props.onClick(1));
    act(() => elements(wrapper, 'rvote-addinput')[0].props.onChange({ target: { value: itemTitle + 2 } }));
    act(() => elements(wrapper, 'rvote-addbutton')[0].props.onClick(1));
    act(() => elements(wrapper, 'rvote-addinput')[0].props.onChange({ target: { value: itemTitle + 3 } }));
    act(() => elements(wrapper, 'rvote-addbutton')[0].props.onClick(1));
    expect(wrapper.getInstance().state.items.length).toEqual(3);
  });
});
