import React from 'react';
import { shallow } from 'enzyme';
import FilmLink from '.';

describe('<FilmLink />', () => {
  it('Renders without crashing', () => {
    const film = {
      title: 'A New Hope',
      episode_id: 4,
      url: 'https://swapi.dev/api/films/1/',
    };

    const wrapper = shallow(<FilmLink film={film} />);
    expect(wrapper.find('article.film')).toHaveLength(1);
  });
});
