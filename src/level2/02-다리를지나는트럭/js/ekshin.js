const solution = (bridgeLength, weight, trucks) => {
  const trucksLength = trucks.length;
  if (
    !(
      1 <= bridgeLength &&
      bridgeLength <= 10_000 &&
      1 <= weight &&
      weight <= 10_000 &&
      1 <= trucksLength &&
      trucksLength <= 10_000
    )
  ) {
    throw new TypeError();
  }

  if (trucks.some((truck) => !(1 <= truck && truck <= weight))) {
    throw new TypeError();
  }

  let tick = 0;
  const movedTrucks = [];
  const movingTrucks = Array.from(
    {
      length: bridgeLength,
    },
    () => 0
  );

  while (movedTrucks.length < trucksLength) {
    const nextTruck = trucks[0];
    const passedTruck = movingTrucks.shift();
    const sumMovingTruckWeights = movingTrucks.reduce(
      (state, movingTruck) => state + movingTruck,
      0
    );

    if (nextTruck && sumMovingTruckWeights + nextTruck <= weight) {
      movingTrucks.push(trucks.shift());

      if (passedTruck > 0) {
        movedTrucks.push(passedTruck);
      }
    } else if (passedTruck > 0) {
      movedTrucks.push(passedTruck);
      movingTrucks.push(0);
    } else {
      movingTrucks.push(0);
    }

    tick = tick + 1;
  }

  return tick;
};

module.exports = solution;
