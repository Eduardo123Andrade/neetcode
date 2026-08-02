const product = (nums = []) => {
  const result = nums.map((item, index, array) => {
    return array
      .filter((_, _index) => _index !== index)
      .reduce((prev, curr) => (prev *= curr), 1);
  });
};
