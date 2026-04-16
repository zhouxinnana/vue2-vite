const DEFAULT_DELAY = 1000;

export function withMockDelay(mockList, delay = DEFAULT_DELAY) {
  return mockList.map((item) => {
    return {
      ...item,
      timeout: item.timeout ?? delay,
    };
  });
}
