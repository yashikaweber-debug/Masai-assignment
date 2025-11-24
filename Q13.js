const getPeopleInfo = (people) => {
  return people.map(({ name, address: { city, street: { name: streetName } } }) => {
    return `${name} lives in ${city} on ${streetName}`;
  });
};
